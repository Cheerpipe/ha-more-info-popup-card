// How much the popup cards cost, measured in the dev instance with a headless
// Chromium. See PLAN-performance.md for what each number means.
//
//   node dev/perf.mjs                         every suite, as tables
//   node dev/perf.mjs updates memory          only some suites
//   node dev/perf.mjs compare a.json b.json   two results, side by side
//   node dev/perf.mjs look <folder>           screenshots and DOM of each surface;
//                                             two builds have to give the same
//   node dev/perf.mjs clean                   removes what a stopped run left
//
//   --bundle <file>   measures another build instead of dist/
//   --json <file>     saves the results, for `compare`
//   --runs <n>        repetitions of each measure (5)
//   --cpu <n>         slows the CPU down, 4 to 6 is like a wall tablet (1)
//   --counts <list>   popups in the view (0,1,10,50,100)
//   --states <n>      entities of the home, made up in the browser (1500)
//   --only <text>     scenarios with that text in their name
//   --uix             with UIX, which patches every card (blocked otherwise)
//
// It signs in with dev/.credentials.json (dev/onboard.mjs), creates dashboards
// and a helper whose names start with `perf-` / `perf_`, and removes them at
// the end. Chromium: CHROME=<path>, or the one of Playwright or Google Chrome.
import { spawn } from "node:child_process";
import {
  existsSync,
  globSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join } from "node:path";
import { parseArgs } from "node:util";

const { values: options, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    bundle: { type: "string" },
    json: { type: "string" },
    runs: { type: "string", default: "5" },
    cpu: { type: "string", default: "1" },
    counts: { type: "string", default: "0,1,10,50,100" },
    states: { type: "string", default: "1500" },
    only: { type: "string" },
    uix: { type: "boolean", default: false },
  },
});

const HA = process.env.HA_URL ?? "http://localhost:8123";
const ROOT = new URL("../", import.meta.url);
const RUNS = Number(options.runs);
const CPU = Number(options.cpu);
const COUNTS = options.counts.split(",").map(Number);
const STATES = Number(options.states);
const BUNDLE =
  options.bundle ?? new URL("dist/ha-more-info-popup-card.js", ROOT).pathname;

const DASHBOARD = "perf-lab";
/** Stands for the library: the build is changed to look for it here. */
const LIBRARY = "perf-library";
const HELPER = "perf_signal";
/** Updates in each measure, and how many of them are drawn. */
const UPDATES = 500;
const DRAWN = 60;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const range = (n) => Array.from({ length: n }, (_, i) => i);

// ---------------------------------------------------------------------------
// Home Assistant
// ---------------------------------------------------------------------------

const credentials = () =>
  JSON.parse(readFileSync(new URL("dev/.credentials.json", ROOT), "utf8"));

const connect = async () => {
  const response = await fetch(`${HA}/auth/token`, {
    method: "POST",
    body: new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: credentials().refresh_token,
      client_id: `${HA}/`,
    }),
  });
  if (!response.ok) throw new Error(`Sign in failed (${response.status})`);
  const { access_token } = await response.json();
  const socket = new WebSocket(`${HA.replace(/^http/, "ws")}/api/websocket`);
  const pending = new Map();
  let last = 0;
  await new Promise((resolve, reject) => {
    socket.onerror = reject;
    socket.onmessage = ({ data }) => {
      const message = JSON.parse(data);
      if (message.type === "auth_required")
        socket.send(JSON.stringify({ type: "auth", access_token }));
      else if (message.type === "auth_ok") resolve();
      else if (message.type === "auth_invalid") reject(new Error("auth"));
      else if (message.type === "result") {
        const { done, fail } = pending.get(message.id);
        pending.delete(message.id);
        if (message.success) done(message.result);
        else fail(new Error(JSON.stringify(message.error)));
      }
    };
  });
  const call = (type, data = {}) =>
    new Promise((done, fail) => {
      pending.set((last += 1), { done, fail });
      socket.send(JSON.stringify({ ...data, id: last, type }));
    });
  return {
    call,
    save: async (urlPath, views) => {
      const dashboards = await call("lovelace/dashboards/list");
      if (!dashboards.some(({ url_path }) => url_path === urlPath)) {
        await call("lovelace/dashboards/create", {
          url_path: urlPath,
          title: urlPath,
          mode: "storage",
          show_in_sidebar: false,
          require_admin: false,
        });
      }
      await call("lovelace/config/save", {
        url_path: urlPath,
        config: { title: urlPath, views },
      });
    },
    helper: async () => {
      const helpers = await call("input_boolean/list");
      if (!helpers.some(({ id }) => id === HELPER))
        await call("input_boolean/create", { name: HELPER });
    },
    toggle: (entity_id) =>
      call("call_service", {
        domain: "input_boolean",
        service: "toggle",
        target: { entity_id },
      }),
    rename: (name) =>
      call("input_boolean/update", { input_boolean_id: HELPER, name }),
    clean: async () => {
      for (const { id, url_path } of await call("lovelace/dashboards/list")) {
        if (url_path.startsWith("perf-"))
          await call("lovelace/dashboards/delete", { dashboard_id: id });
      }
      for (const { id } of await call("input_boolean/list")) {
        if (id.startsWith("perf_"))
          await call("input_boolean/delete", { input_boolean_id: id });
      }
    },
    close: () => socket.close(),
  };
};

// ---------------------------------------------------------------------------
// Browser (DevTools protocol)
// ---------------------------------------------------------------------------

const chrome = () => {
  const found = [
    process.env.CHROME,
    ...globSync(
      `${homedir()}/{Library/Caches,.cache}/ms-playwright/chromium_headless_shell-*/*/{chrome-headless-shell,headless_shell}`,
    ),
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/chromium",
    "/usr/bin/google-chrome",
  ].find((path) => path && existsSync(path));
  if (!found) throw new Error("No Chromium found: set CHROME=<path>");
  return found;
};

/** Runs in the page. `P` drives Home Assistant and waits for it. */
const helpers = (count) => {
  const root = () => document.querySelector("home-assistant");
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  /** After every microtask: all the elements have been drawn again. */
  const drawn = () =>
    new Promise((resolve) => {
      const { port1, port2 } = new MessageChannel();
      port1.onmessage = resolve;
      port2.postMessage(0);
    });
  const frame = () => new Promise((resolve) => requestAnimationFrame(resolve));
  const deep = (node, selector, found = []) => {
    for (const element of node.querySelectorAll("*")) {
      if (element.matches(selector)) found.push(element);
      if (element.shadowRoot) deep(element.shadowRoot, selector, found);
    }
    return found;
  };
  const until = async (check, ms = 15000) => {
    const start = performance.now();
    while (performance.now() - start < ms) {
      try {
        const value = await check();
        if (value) return value;
      } catch {
        // Not there yet.
      }
      await wait(10);
    }
    throw new Error(`Timeout: ${check}`);
  };
  const dialog = () =>
    root()?.shadowRoot?.querySelector("more-info-popup-dialog");
  /** Made-up entities, like the ones of a home with many devices. */
  const extra = {};
  const domains = ["sensor", "binary_sensor", "light", "switch", "sensor"];
  for (let i = 0; i < count; i += 1) {
    const domain = domains[i % domains.length];
    const id = `${domain}.perf_${i}`;
    const at = new Date().toISOString();
    extra[id] = {
      entity_id: id,
      state: String(i),
      attributes: { friendly_name: `Perf ${i}` },
      last_changed: at,
      last_updated: at,
      context: { id: "", parent_id: null, user_id: null },
    };
  }
  let updateHass;
  /** Home Assistant replaces `states` with its own ones on every change. */
  const inflate = () => {
    const app = root();
    updateHass = app._updateHass.bind(app);
    app._updateHass = (changes) =>
      updateHass(
        changes.states
          ? { ...changes, states: { ...extra, ...changes.states } }
          : changes,
      );
    app._updateHass({ states: app.hass.states });
  };
  let tick = 0;
  /** What Home Assistant has after an entity changes. */
  const next = (id) => {
    const { states } = root().hass;
    tick += 1;
    return { ...states, [id]: { ...states[id], state: String(tick) } };
  };
  /** The longest task since the last time it was asked for (ms). */
  let longest = 0;
  const observer = new PerformanceObserver((list) => {
    for (const { duration } of list.getEntries())
      longest = Math.max(longest, duration);
  });
  observer.observe({ type: "longtask" });
  window.P = {
    longest: () => {
      const value = longest;
      longest = 0;
      return value;
    },
    root,
    wait,
    frame,
    drawn,
    deep,
    until,
    dialog,
    ready: async () => {
      await until(() => root().hass.states && root().hass.panels);
      inflate();
      await until(() => deep(document, "hui-view")[0]);
      await until(() => customElements.get("more-info-popup-card"));
      await wait(1500);
    },
    /**
     * `n` new states of an entity, one after the other (ms of script for each
     * one). With `frames` each one is drawn: for the style and the layout.
     */
    updates: async (n, id, frames) => {
      let spent = 0;
      for (let i = 0; i < n; i += 1) {
        if (frames) await frame();
        const states = next(id);
        const start = performance.now();
        updateHass({ states });
        await drawn();
        spent += performance.now() - start;
      }
      return spent / n;
    },
    go: (path) => {
      history.pushState(null, "", path);
      window.dispatchEvent(
        new CustomEvent("location-changed", { detail: { replace: false } }),
      );
    },
    shown: () => until(() => dialog()?._seen && dialog()._open),
    closed: () => until(() => !dialog()?._params),
    count: (selector) => deep(document, selector).length,
  };
};

const browse = async () => {
  const profile = mkdtempSync(join(tmpdir(), "perf-popup-"));
  const child = spawn(
    chrome(),
    [
      "--headless",
      "--remote-debugging-port=0",
      `--user-data-dir=${profile}`,
      "--no-first-run",
      "--window-size=1280,900",
      "--js-flags=--expose-gc",
      "about:blank",
    ],
    { stdio: ["ignore", "ignore", "pipe"] },
  );
  const stop = () => {
    child.kill("SIGKILL");
    rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
  };
  process.on("exit", stop);
  // Without this, a stopped run leaves its browser open.
  for (const signal of ["SIGINT", "SIGTERM"])
    process.on(signal, () => process.exit(1));
  const url = await new Promise((resolve, reject) => {
    let text = "";
    child.stderr.on("data", (data) => {
      text += data;
      const found = text.match(/DevTools listening on (ws:\S+)/);
      if (found) resolve(found[1]);
    });
    setTimeout(() => reject(new Error(`No DevTools: ${text}`)), 15000);
  });
  const socket = new WebSocket(url);
  await new Promise((resolve) => (socket.onopen = resolve));
  const pending = new Map();
  const listeners = new Set();
  let last = 0;
  let session;
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    if (!message.id) {
      listeners.forEach((listener) => listener(message));
      return;
    }
    const { done, fail } = pending.get(message.id);
    pending.delete(message.id);
    if (message.error) fail(new Error(JSON.stringify(message.error)));
    else done(message.result);
  };
  const send = (method, params = {}) =>
    new Promise((done, fail) => {
      pending.set((last += 1), { done, fail });
      socket.send(
        JSON.stringify({ id: last, method, params, sessionId: session }),
      );
    });
  const once = (method) =>
    new Promise((resolve) => {
      const listener = (message) => {
        if (message.method !== method) return;
        listeners.delete(listener);
        resolve(message.params);
      };
      listeners.add(listener);
    });
  const { targetId } = await send("Target.createTarget", {
    url: "about:blank",
  });
  const { sessionId } = await send("Target.attachToTarget", {
    targetId,
    flatten: true,
  });
  session = sessionId;
  for (const domain of ["Page", "Runtime", "Network", "Performance"])
    await send(`${domain}.enable`);
  const page = {
    send,
    listeners,
    errors: [],
    /** Messages sent to Home Assistant, by type. */
    sent: new Map(),
    eval: async (source) => {
      const { result, exceptionDetails } = await send("Runtime.evaluate", {
        expression: `(async () => { ${source} })()`,
        awaitPromise: true,
        returnByValue: true,
        userGesture: true,
      });
      if (exceptionDetails) {
        throw new Error(
          exceptionDetails.exception?.description ?? exceptionDetails.text,
        );
      }
      return result.value;
    },
    goto: async (path) => {
      const loaded = once("Page.loadEventFired");
      await send("Page.navigate", { url: HA + path });
      await loaded;
    },
    /** Loads a view of the bench and waits until it is quiet. */
    open: async (path) => {
      await page.goto("/static/icons/favicon.ico");
      await page.goto(path);
      await page.eval("await P.ready()");
    },
    cpu: (rate) => send("Emulation.setCPUThrottlingRate", { rate }),
    metrics: async () => {
      const { metrics } = await send("Performance.getMetrics");
      return Object.fromEntries(
        metrics.map(({ name, value }) => [name, value]),
      );
    },
    /** What the main thread does while `action` runs (ms). */
    measure: async (action) => {
      const before = await page.metrics();
      const value = await action();
      const after = await page.metrics();
      const ms = (name) => (after[name] - before[name]) * 1000;
      return {
        value,
        style: ms("RecalcStyleDuration"),
        layout: ms("LayoutDuration"),
        // Not `ScriptDuration`: it says less than a profile of the same thing.
        task: ms("TaskDuration"),
      };
    },
    memory: async () => {
      for (let i = 0; i < 3; i += 1) await send("HeapProfiler.collectGarbage");
      const { usedSize } = await send("Runtime.getHeapUsage");
      const { nodes, jsEventListeners } = await send("Memory.getDOMCounters");
      return { heap: usedSize / 1024, nodes, listeners: jsEventListeners };
    },
  };
  listeners.add(({ method, params }) => {
    if (method === "Network.webSocketFrameSent") {
      for (const { type } of [JSON.parse(params.response.payloadData)].flat())
        page.sent.set(type, (page.sent.get(type) ?? 0) + 1);
    }
    if (method === "Runtime.exceptionThrown") {
      const { exception, text } = params.exceptionDetails;
      page.errors.push((exception?.description ?? text).slice(0, 200));
    }
  });
  // The measured build, with the library of the bench.
  const source = readFileSync(BUNDLE, "utf8").replaceAll(
    '"more-info-popups"',
    `"${LIBRARY}"`,
  );
  const body = Buffer.from(source).toString("base64");
  listeners.add(({ method, params }) => {
    if (method !== "Fetch.requestPaused") return;
    const { requestId, request } = params;
    if (request.url.includes("/uix/")) {
      send("Fetch.failRequest", { requestId, errorReason: "BlockedByClient" });
      return;
    }
    send("Fetch.fulfillRequest", {
      requestId,
      responseCode: 200,
      responseHeaders: [{ name: "Content-Type", value: "text/javascript" }],
      body,
    });
  });
  await send("Network.setBypassServiceWorker", { bypass: true });
  await send("Fetch.enable", {
    patterns: [
      { urlPattern: "*ha-more-info-popup-card.js*" },
      ...(options.uix ? [] : [{ urlPattern: "*/uix/uix.js*" }]),
    ],
  });
  // Signs in as the login form does; the tokens stay in this profile.
  await page.goto("/static/icons/favicon.ico");
  const { username, password } = credentials();
  await page.eval(`
    const post = async (url, body) =>
      (await fetch(url, { method: "POST", body })).json();
    const id = ${JSON.stringify(`${HA}/`)};
    const flow = await post("/auth/login_flow", JSON.stringify({
      client_id: id, handler: ["homeassistant", null], redirect_uri: id,
    }));
    const { result } = await post("/auth/login_flow/" + flow.flow_id,
      JSON.stringify({
        client_id: id,
        username: ${JSON.stringify(username)},
        password: ${JSON.stringify(password)},
      }));
    const tokens = await post("/auth/token", new URLSearchParams({
      client_id: id, code: result, grant_type: "authorization_code",
    }));
    localStorage.setItem("hassTokens", JSON.stringify({
      ...tokens, hassUrl: location.origin, clientId: id,
      expires: Date.now() + tokens.expires_in * 1000,
    }));
  `);
  await send("Page.addScriptToEvaluateOnNewDocument", {
    source: `(${helpers})(${STATES})`,
  });
  page.close = () => {
    socket.close();
    stop();
  };
  return page;
};

// ---------------------------------------------------------------------------
// Scenarios
// ---------------------------------------------------------------------------

const tile = (entity) => ({ type: "tile", entity });
const LIGHTS = [
  "light.bed_light",
  "light.ceiling_lights",
  "light.kitchen_lights",
];
const isOn = (entity) => ({ condition: "state", entity, state: "on" });
/** A condition of its own for each popup, as they usually have. */
const isOnFor = (entity, i) => ({
  ...isOn(entity),
  state: ["on", `perf_${i}`],
});
const never = { condition: "state", entity: "sun.sun", state: "perf" };

/** A popup like the ones of a room: 8 cards, some of them nested. */
const popup = (i, extra = {}) => ({
  type: "custom:more-info-popup-card",
  popup_id: `perf_${i}`,
  name: `Perf ${i}`,
  entity: LIGHTS[i % LIGHTS.length],
  cards: [
    { type: "custom:more-info-state-card", entity: LIGHTS[i % LIGHTS.length] },
    {
      type: "custom:more-info-controls-card",
      controls: [{ entity: LIGHTS[1], attribute: "effect" }],
    },
    { type: "heading", heading: `Room ${i}` },
    ...LIGHTS.map(tile),
    { type: "horizontal-stack", cards: LIGHTS.slice(0, 2).map(tile) },
    { type: "entities", entities: LIGHTS },
  ],
  ...extra,
});

const page = (i, extra) => ({
  id: `page_${i}`,
  name: `Page ${i}`,
  icon: "mdi:home",
  cards: LIGHTS.map(tile),
  ...extra,
});

/** What there is in the view, by how many. */
const CARDS = {
  popup: (i) => popup(i),
  match: (i) =>
    popup(i, {
      entity: undefined,
      replace_more_info: true,
      match: { domain: "light", entity_glob: `light.perf_*${i % 2 ? 2 : 7}` },
      cards: [tile("this"), { type: "entities", entities: ["this"] }],
    }),
  "open_when (state)": (i) =>
    popup(i, { open_when: [isOnFor(`input_boolean.${HELPER}`, i)] }),
  "open_when (screen)": (i) =>
    popup(i, {
      open_when: [
        { condition: "screen", media_query: `(min-width: ${9000 + i}px)` },
      ],
    }),
  // It is also mounted as a copy, for the other views.
  "dashboard, on this view": (i) =>
    popup(i, {
      scope: "dashboard",
      visibility: [isOnFor(LIGHTS[0], i)],
      open_when: [isOnFor(`input_boolean.${HELPER}`, i)],
    }),
  "match, none": (i) =>
    popup(i, {
      entity: undefined,
      replace_more_info: true,
      match: { domain: "light", entity_glob: "light.nothing_*" },
      cards: [tile("this")],
    }),
  pages: (i) =>
    popup(i, {
      pages: [page(1), page(2, { visibility: [isOn(LIGHTS[0])] }), "history"],
    }),
  "native, hidden": (i) => ({
    ...tile(LIGHTS[i % LIGHTS.length]),
    visibility: [never],
  }),
  "native tile": (i) => tile(LIGHTS[i % LIGHTS.length]),
  "state card": (i) => ({
    type: "custom:more-info-state-card",
    entity: LIGHTS[i % LIGHTS.length],
  }),
  "controls card": (i) => ({
    type: "custom:more-info-controls-card",
    controls: [
      { entity: LIGHTS[1], attribute: "effect" },
      { entity: LIGHTS[i % LIGHTS.length] },
    ],
  }),
};

const view = (path, cards) => ({
  title: path,
  path,
  type: "sections",
  sections: [
    { type: "grid", cards: ["sun.sun", ...LIGHTS].map(tile) },
    { type: "grid", cards },
  ],
});

/** Popups that are not in the view on screen: where they are, and what. */
const REMOTE = {
  "dashboard copies": () => ({ scope: "dashboard" }),
  "dashboard copies + visibility": (i) => ({
    scope: "dashboard",
    visibility: [isOnFor(LIGHTS[0], i)],
  }),
  "library copies": () => ({}),
  "library copies + visibility": (i) => ({
    visibility: [isOnFor(LIGHTS[0], i)],
  }),
};

const wanted = (name) => !options.only || name.includes(options.only);

/** Saves a scenario; `/perf-lab/main` is the view to measure. */
const prepare = async (ha, kind, n) => {
  const remote = REMOTE[kind];
  const cards = range(n).map((i) =>
    remote ? popup(i, remote(i)) : CARDS[kind](i),
  );
  const inLibrary = kind.startsWith("library");
  await ha.save(DASHBOARD, [
    view("main", remote ? [] : cards),
    view("empty", []),
    view("other", remote && !inLibrary ? cards : []),
  ]);
  await ha.save(LIBRARY, [view("main", inLibrary ? cards : [])]);
};

const MAIN = `/${DASHBOARD}/main`;
const EMPTY = `/${DASHBOARD}/empty`;

// ---------------------------------------------------------------------------
// Results
// ---------------------------------------------------------------------------

const results = [];

const median = (values) => {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = sorted.length >> 1;
  return sorted.length % 2
    ? sorted[middle]
    : (sorted[middle - 1] + sorted[middle]) / 2;
};

const spread = (values) => {
  const center = median(values);
  return median(values.map((value) => Math.abs(value - center)));
};

const digits = (value) => {
  const size = Math.abs(value);
  const decimals = size < 1 ? 3 : size < 10 ? 2 : size < 100 ? 1 : 0;
  return value === 0 ? "0" : value.toFixed(decimals);
};

/** One row of a suite: `samples` by the name of the measure. */
const record = (suite, name, samples) => {
  const row = { suite, name, measures: {} };
  for (const [measure, values] of Object.entries(samples)) {
    const list = [values].flat();
    row.measures[measure] = { median: median(list), spread: spread(list) };
  }
  results.push(row);
  console.log(
    `${suite} · ${name}: ${Object.entries(row.measures)
      .map(
        ([measure, value]) =>
          `${measure} ${digits(value.median)}±${digits(value.spread)}`,
      )
      .join(", ")}`,
  );
};

const table = (rows) => {
  const widths = rows[0].map((_, column) =>
    Math.max(...rows.map((row) => row[column].length)),
  );
  const line = (row) =>
    `| ${row.map((cell, column) => cell.padEnd(widths[column])).join(" | ")} |`;
  const [head, ...body] = rows;
  return [
    line(head),
    `| ${widths.map((width) => "-".repeat(width)).join(" | ")} |`,
    ...body.map(line),
  ].join("\n");
};

const print = (list) => {
  for (const suite of new Set(list.map((row) => row.suite))) {
    const rows = list.filter((row) => row.suite === suite);
    const measures = [...new Set(rows.flatMap((r) => Object.keys(r.measures)))];
    console.log(`\n### ${suite}\n`);
    console.log(
      table([
        ["", ...measures],
        ...rows.map(({ name, measures: found }) => [
          name,
          ...measures.map((measure) => {
            const value = found[measure];
            return value
              ? `${digits(value.median)} ± ${digits(value.spread)}`
              : "";
          }),
        ]),
      ]),
    );
  }
};

const compare = (before, after) => {
  for (const suite of new Set(before.map((row) => row.suite))) {
    const rows = [["", "", "before", "after", "change"]];
    for (const { name, measures } of before.filter((r) => r.suite === suite)) {
      const other = after.find((r) => r.suite === suite && r.name === name);
      for (const [measure, old] of Object.entries(measures)) {
        const now = other?.measures[measure];
        if (!now) continue;
        const noise = old.spread + now.spread;
        const change = now.median - old.median;
        rows.push([
          name,
          measure,
          `${digits(old.median)} ± ${digits(old.spread)}`,
          `${digits(now.median)} ± ${digits(now.spread)}`,
          Math.abs(change) <= noise * 2
            ? "="
            : `${change > 0 ? "+" : ""}${((change / (old.median || 1)) * 100).toFixed(0)}%`,
        ]);
      }
    }
    if (rows.length > 1) console.log(`\n### ${suite}\n\n${table(rows)}`);
  }
};

// ---------------------------------------------------------------------------
// Suites
// ---------------------------------------------------------------------------

/** `action` as many times as asked for, by measure. */
const repeat = async (runs, action) => {
  const samples = {};
  for (const run of range(runs)) {
    for (const [name, value] of Object.entries(await action(run)))
      (samples[name] ??= []).push(value);
  }
  return samples;
};

/** An entity that no card shows. */
const NOWHERE = "sensor.perf_0";

/** Script and layout of the main thread, per update. */
const perUpdate = async (tab, id = NOWHERE) => {
  const script = await tab.eval(`return P.updates(${UPDATES}, "${id}")`);
  const { style, layout } = await tab.measure(() =>
    tab.eval(`return P.updates(${DRAWN}, "${id}", true)`),
  );
  return {
    "script (ms)": script,
    "style + layout (ms)": (style + layout) / DRAWN,
  };
};

/**
 * What a new state costs in the main thread. Each load of the page is one
 * sample: they differ more between them than the measures of the same one.
 */
const updateCost = (tab, setUp = "", id = NOWHERE, runs = RUNS) =>
  repeat(runs, async () => {
    await tab.open(MAIN);
    if (setUp) await tab.eval(setUp);
    return throttled(tab, async () => {
      // The code has to be compiled and hot first.
      await perUpdate(tab, id);
      const samples = await repeat(3, () => perUpdate(tab, id));
      return Object.fromEntries(
        Object.entries(samples).map(([name, list]) => [name, median(list)]),
      );
    });
  });

const throttled = async (tab, action) => {
  await tab.cpu(CPU);
  try {
    return await action();
  } finally {
    await tab.cpu(1);
  }
};

/** The main thread while something is done, and its longest stop. */
const work = async (tab, source, time) => {
  await tab.eval("P.longest()");
  tab.sent.clear();
  const { value, task, style, layout } = await tab.measure(() =>
    tab.eval(`${source}; await P.wait(${time}); return P.longest()`),
  );
  return {
    "main thread (ms)": task,
    "style + layout (ms)": style + layout,
    "longest task (ms)": value,
    "conditions subscribed": tab.sent.get("subscribe_condition") ?? 0,
  };
};

const edit = (on) => `
  P.deep(document, "hui-root")[0].lovelace.setEditMode(${on})`;

/** The editor of a card of the view, by its position. */
const openEditor = (index) => `
  const card = P.deep(document, "hui-card-edit-mode").at(${index});
  card.dispatchEvent(new CustomEvent("ll-edit-card", {
    bubbles: true, composed: true, detail: { path: card.path },
  }))`;

/** `id`: an expression. */
const open = (id) => `
  window.dispatchEvent(new CustomEvent("ll-custom", {
    detail: { more_info_popup: ${id} },
  }));
  await P.shown()`;

const close = `
  P.dialog().closeDialog();
  await P.closed()`;

/** Every kind by every count; the view without any of them, only once. */
const each = async (kinds, action, counts = COUNTS) => {
  const list = kinds.filter(wanted);
  if (list.length && counts.includes(0)) await action(list[0], 0, "nothing");
  for (const kind of list) {
    for (const n of counts.filter(Boolean))
      await action(kind, n, `${kind} × ${n}`);
  }
};

const MOUNTED = [
  "popup",
  "match",
  "match, none",
  "open_when (state)",
  "dashboard, on this view",
  "native, hidden",
  "native tile",
];

const most = () => [Math.max(...COUNTS)];

const SUITES = {
  /** What the browser needs to have the code ready, in an empty page. */
  load: async (ha, tab) => {
    const samples = await repeat(RUNS * 3, async (run) => {
      await tab.goto("/static/icons/favicon.ico");
      await tab.cpu(CPU);
      const value = await tab.eval(`
        const code = await (await fetch(
          "/local/more-info-popup-card/ha-more-info-popup-card.js?${run}",
        )).blob();
        const url = URL.createObjectURL(code);
        const start = performance.now();
        await import(url);
        return performance.now() - start;`);
      await tab.cpu(1);
      return { "parse and run (ms)": value };
    });
    record(
      "load",
      `${(readFileSync(BUNDLE).length / 1024).toFixed(0)} KB`,
      samples,
    );
  },

  /** A new state of an entity that is nowhere, with every popup closed. */
  updates: (ha, tab) =>
    each(
      [...Object.keys(CARDS), ...Object.keys(REMOTE)],
      async (kind, n, name) => {
        await prepare(ha, kind, n);
        record("updates", name, await updateCost(tab));
      },
    ),

  /** The same while the dashboard is edited (placeholders). */
  editing: (ha, tab) =>
    each(
      ["popup", "open_when (state)", "native tile"],
      async (kind, n, name) => {
        await prepare(ha, kind, n);
        const setUp = `${edit(true)}; await P.wait(1500)`;
        record("editing", name, await updateCost(tab, setUp));
      },
    ),

  /** Going to the view the first time, and coming back to it. */
  mount: (ha, tab) =>
    each([...MOUNTED, ...Object.keys(REMOTE)], async (kind, n, name) => {
      await prepare(ha, kind, n);
      const again = {};
      const first = await repeat(RUNS, async () => {
        await tab.open(EMPTY);
        return throttled(tab, async () => {
          const value = await work(tab, `P.go("${MAIN}")`, 2500);
          for (const [name, sample] of Object.entries(
            await work(
              tab,
              `P.go("${EMPTY}"); await P.wait(500); P.go("${MAIN}")`,
              1500,
            ),
          ))
            (again[name] ??= []).push(sample);
          return value;
        });
      });
      record("mount", `${name}, first time`, first);
      record("mount", `${name}, back to it`, again);
    }),

  /** Loading the page on the view: with the copies of the other ones. */
  start: (ha, tab) =>
    each(
      [
        "popup",
        "dashboard, on this view",
        ...Object.keys(REMOTE),
        "native tile",
      ],
      async (kind, n, name) => {
        await prepare(ha, kind, n);
        const samples = await repeat(RUNS, async () => {
          await tab.goto("/static/icons/favicon.ico");
          tab.sent.clear();
          return throttled(tab, async () => {
            const { task, style, layout } = await tab.measure(async () => {
              await tab.goto(MAIN);
              await tab.eval("await P.ready(); await P.wait(3000)");
            });
            return {
              "main thread (ms)": task,
              "style + layout (ms)": style + layout,
              "conditions subscribed": tab.sent.get("subscribe_condition") ?? 0,
            };
          });
        });
        record("start", name, samples);
      },
    ),

  /** The editor of a card: until it is there, and then each change (a key). */
  editor: async (ha, tab) => {
    const tiles = (n) => range(n).map((i) => tile(LIGHTS[i % LIGHTS.length]));
    const page = (i) => ({ name: `Page ${i}`, cards: tiles(6) });
    const kinds = {
      "popup, 2 cards": popup(0, { cards: tiles(2) }),
      "popup, 30 cards": popup(0, { cards: tiles(30) }),
      "popup, 5 pages of 6 cards": popup(0, {
        cards: tiles(6),
        pages: range(4).map(page),
      }),
      "native stack, 30 cards": { type: "vertical-stack", cards: tiles(30) },
    };
    for (const [name, card] of Object.entries(kinds)) {
      if (!wanted(name)) continue;
      await ha.save(DASHBOARD, [view("main", [card])]);
      const samples = await repeat(RUNS, async () => {
        await tab.goto("/static/icons/favicon.ico");
        await tab.goto(`${MAIN}?edit=1`);
        await tab.eval("await P.ready(); await P.wait(2500)");
        await tab.cpu(CPU);
        const opened = await tab.measure(() =>
          tab.eval(`${openEditor(-1)}; await P.wait(2500)`),
        );
        const change = (times) =>
          tab.eval(`
            const editor = P.deep(document, "hui-card-element-editor")[0];
            const own = P.deep(editor.shadowRoot, "*").find((element) =>
              /-card-editor$/.test(element.localName));
            for (let i = 0; i < ${times}; i += 1) {
              const key = editor.value.type === "vertical-stack" ? "title" : "name";
              own.dispatchEvent(new CustomEvent("config-changed", {
                bubbles: true, composed: true,
                detail: { config: { ...editor.value, [key]: "Key " + i } },
              }));
              await P.drawn();
              await P.wait(60);
            }
            if (!editor.value.name && !editor.value.title)
              throw new Error("The editor did not change");`);
        await change(5);
        const changed = await tab.measure(() => change(20));
        await tab.cpu(1);
        return {
          "open, main thread (ms)": opened.task,
          "each change, main thread (ms)": changed.task / 20,
          "each change, style + layout (ms)":
            (changed.style + changed.layout) / 20,
        };
      });
      record("editor", name, samples);
    }
  },

  /** Memory once it is quiet. */
  memory: (ha, tab) =>
    each(
      [...MOUNTED, ...Object.keys(REMOTE)],
      async (kind, n, name) => {
        await prepare(ha, kind, n);
        const quiet = await repeat(2, async () => {
          await tab.open(MAIN);
          await tab.eval("await P.wait(4000)");
          return tab.memory();
        });
        record("memory", name, quiet);
      },
      [0, ...most()],
    ),

  /** What 50 more uses leave in memory: it has to be about nothing. */
  leaks: async (ha, tab) => {
    const always = { condition: "state", entity: "sun.sun", state_not: "perf" };
    const extra = {
      open_when: [never],
      visibility: [always],
      scope: "dashboard",
    };
    const cards = range(10).map((i) => popup(i, extra));
    cards[1] = popup(1, { ...extra, keep_alive: true });
    cards[2] = CARDS.pages(2);
    await ha.save(DASHBOARD, [view("main", cards), view("empty", [])]);
    await ha.save(LIBRARY, [
      view(
        "main",
        range(10).map((i) => popup(`library_${i}`, extra)),
      ),
    ]);
    const go = (path) => `P.go("${path}"); await P.wait(100);`;
    const use = (id) => `${open(id)}; ${close}; await P.wait(50);`;
    const uses = {
      "view changes": `${go(EMPTY)} ${go(MAIN)}`,
      "changes of panel": `${go("/profile/general")} ${go(MAIN)}`,
      "openings of a popup": use("'perf_0'"),
      "openings, keep_alive": use("'perf_1'"),
      "openings, pages": use("'perf_2'"),
      "openings, all of them": use("`perf_${i % 10}`"),
      "changes to edit mode": `${edit(true)}; await P.wait(100);
        ${edit(false)}; await P.wait(100);`,
    };
    for (const [name, source] of Object.entries(uses)) {
      if (!wanted(name)) continue;
      await tab.open(MAIN);
      const times = (n) =>
        tab.eval(`for (let i = 0; i < ${n}; i += 1) { ${source} }`);
      await times(10);
      await sleep(1500);
      const before = await tab.memory();
      await times(50);
      await sleep(1500);
      const after = await tab.memory();
      record(
        "leaks",
        `50 ${name}`,
        Object.fromEntries(
          Object.keys(after).map((key) => [key, after[key] - before[key]]),
        ),
      );
    }
  },

  /** From asking for a popup until it is open, and what it does meanwhile. */
  open: (ha, tab) =>
    each(
      ["popup", "pages", "open_when (state)"],
      async (kind, n, title) => {
        await prepare(ha, kind, n);
        const samples = { "the first one": {}, "the next ones": {} };
        await repeat(RUNS, async () => {
          await tab.open(MAIN);
          for (const [i, name] of [
            "the first one",
            "the next ones",
          ].entries()) {
            const found = await throttled(tab, async () => {
              await tab.eval("P.longest()");
              const { value, task, style, layout } = await tab.measure(() =>
                tab.eval(`
                  const start = performance.now();
                  ${open("'perf_0'")};
                  const time = performance.now() - start;
                  await P.wait(500);
                  return [time, P.longest()];`),
              );
              await tab.eval(`${close}; await P.wait(${i ? 0 : 800})`);
              return {
                "until open (ms)": value[0],
                "main thread (ms)": task,
                "style + layout (ms)": style + layout,
                "longest task (ms)": value[1],
              };
            });
            for (const [measure, value] of Object.entries(found))
              (samples[name][measure] ??= []).push(value);
          }
          return {};
        });
        for (const [name, found] of Object.entries(samples))
          record("open", `${title}, ${name}`, found);
      },
      [1, ...most()],
    ),

  /** A new state with a popup open. */
  opened: (ha, tab) =>
    each(
      ["popup", "pages"],
      async (kind, n, name) => {
        await prepare(ha, kind, n);
        const setUp = `${open("'perf_0'")}; await P.wait(1000)`;
        record("opened", `${name}, closed`, await updateCost(tab));
        record("opened", `${name}, open`, await updateCost(tab, setUp));
        record(
          "opened",
          `${name}, open, a state it shows`,
          await updateCost(tab, setUp, LIGHTS[0]),
        );
      },
      [1, ...most()],
    ),

  /** Nobody touches anything: windows of 5 seconds, and what ran in them. */
  idle: async (ha, tab) => {
    const { identifier } = await tab.send(
      "Page.addScriptToEvaluateOnNewDocument",
      {
        source: `
          window.perfRan = 0;
          for (const name of ["setTimeout", "setInterval",
            "requestAnimationFrame", "requestIdleCallback"]) {
            const original = window[name];
            window[name] = (callback, ...rest) => original((...args) => {
              window.perfRan += 1;
              return callback(...args);
            }, ...rest);
          }`,
      },
    );
    await each(
      ["popup", "dashboard, on this view", ...Object.keys(REMOTE)],
      async (kind, n, name) => {
        await prepare(ha, kind, n);
        await tab.open(MAIN);
        await tab.eval("await P.wait(8000)");
        const samples = await repeat(RUNS, async () => {
          const before = await tab.eval("return window.perfRan");
          const { task } = await tab.measure(() => sleep(5000));
          const after = await tab.eval("return window.perfRan");
          return {
            "main thread (ms)": task,
            "timers and frames": after - before,
          };
        });
        record("idle", name, samples);
      },
      [0, ...most()],
    );
    await tab.send("Page.removeScriptToEvaluateOnNewDocument", { identifier });
  },
};

/** What there is in the page, with its shadow roots, as text. */
const TREE = `
  const lines = [];
  const walk = (node, depth) => {
    const add = (text) => lines.push("  ".repeat(depth) + text);
    if (node.nodeType === Node.TEXT_NODE && node.data.trim())
      add(node.data.trim());
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    if (/^(style|script)$/.test(node.localName)) return;
    const attributes = [...node.attributes]
      .map(({ name, value }) =>
        " " + name + "=" + JSON.stringify(value.trim().replace(/\\s+/g, " ")))
      .sort().join("");
    add(node.localName + attributes);
    for (const child of node.shadowRoot?.childNodes ?? []) walk(child, depth + 1);
    for (const child of node.childNodes) walk(child, depth + 1);
  };
  walk(P.root(), 0);
  // Home Assistant makes up some IDs each time.
  return lines.join("\\n").replace(/(wa-[a-z-]+-)[\\w-]{21}(?=")/g, "$1*");`;

/** Every surface of the card, to tell whether a change can be seen. */
const look = async (ha, tab, folder) => {
  mkdirSync(folder, { recursive: true });
  const shoot = async (name) => {
    await tab.eval("await P.wait(1500)");
    const { data } = await tab.send("Page.captureScreenshot");
    writeFileSync(join(folder, `${name}.png`), Buffer.from(data, "base64"));
    writeFileSync(join(folder, `${name}.txt`), await tab.eval(TREE));
  };
  const size = (width, height) =>
    tab.send("Emulation.setDeviceMetricsOverride", {
      width,
      height,
      deviceScaleFactor: 1,
      mobile: width < 600,
    });
  const signal = `input_boolean.${HELPER}`;
  const never = { condition: "state", entity: signal, state: "perf" };
  await ha.save(DASHBOARD, [
    view("main", [
      popup(0),
      CARDS.match(1),
      popup(2, { scope: "dashboard", visibility: [never] }),
      popup(3, { open_when: [never], name: undefined }),
      popup(4, { name: undefined, entity: signal }),
      popup(5, { name: undefined, entity: "light.perf_missing" }),
      popup("library_0"),
      CARDS.pages(7),
    ]),
    view("empty", []),
  ]);
  await ha.save(LIBRARY, [
    view("main", [popup("library_0"), popup("library_1"), popup("library_1")]),
  ]);
  await tab.send("Emulation.setEmulatedMedia", {
    features: [{ name: "prefers-reduced-motion", value: "reduce" }],
  });
  for (const [screen, ...at] of [
    ["desktop", 1280, 900],
    ["phone", 390, 844],
  ]) {
    await size(...at);
    const goto = async (path) => {
      await tab.goto("/static/icons/favicon.ico");
      await tab.goto(path);
      await tab.eval("await P.ready(); await P.wait(3000)");
    };
    await goto(MAIN);
    await shoot(`${screen}-view`);
    for (const [name, id] of [
      ["popup", "perf_0"],
      ["pages", "perf_7"],
      ["library", "library_1"],
    ]) {
      await tab.eval(open(`"${id === "library_1" ? "perf_library_1" : id}"`));
      await shoot(`${screen}-popup-${name}`);
      await tab.eval(`${close}; await P.wait(500)`);
    }
    await goto(`${MAIN}?edit=1`);
    await shoot(`${screen}-edit`);
    // One of the popups takes its name and its icon from this entity.
    await ha.toggle(signal);
    await ha.rename("Another name");
    await shoot(`${screen}-edit-new-state`);
    await ha.toggle(signal);
    await ha.rename(HELPER);
    await tab.eval(edit(false));
    await shoot(`${screen}-edit-done`);
    await goto(`/${LIBRARY}/main`);
    await shoot(`${screen}-library`);
    for (const [name, index] of [
      ["match", -7],
      ["pages", -1],
    ]) {
      await goto(`${MAIN}?edit=1`);
      await tab.eval(openEditor(index));
      await shoot(`${screen}-editor-${name}`);
    }
  }
};

const main = async () => {
  const [command, ...rest] = positionals;
  if (command === "compare") {
    const [before, after] = rest.map((file) =>
      JSON.parse(readFileSync(file, "utf8")),
    );
    compare(before.results, after.results);
    return;
  }
  const ha = await connect();
  if (command === "clean") {
    await ha.clean();
    ha.close();
    return;
  }
  if (command === "look") {
    await ha.helper();
    const tab = await browse();
    try {
      await look(ha, tab, rest[0] ?? "look");
    } finally {
      tab.close();
      await ha.clean();
      ha.close();
    }
    return;
  }
  const names = positionals.length ? positionals : Object.keys(SUITES);
  const unknown = names.find((name) => !SUITES[name]);
  if (unknown) throw new Error(`Unknown suite: ${unknown}`);
  await ha.helper();
  const tab = await browse();
  try {
    for (const name of names) await SUITES[name](ha, tab);
  } finally {
    tab.close();
    await ha.clean();
    ha.close();
  }
  print(results);
  if (tab.errors.length) console.log("\nErrors in the page:", tab.errors);
  if (options.json) {
    const info = { bundle: BUNDLE, cpu: CPU, runs: RUNS, states: STATES };
    writeFileSync(options.json, JSON.stringify({ info, results }, null, 2));
  }
};

await main();
