/** The panel of the dashboard on screen, where Home Assistant has it. */
export const drawDashboard = <T extends object>(lovelace: T) => {
  const root = document.createElement("home-assistant");
  const main = document.createElement("home-assistant-main");
  const resolver = document.createElement("partial-panel-resolver");
  const panel = Object.assign(document.createElement("ha-panel-lovelace"), {
    lovelace,
  });
  resolver.append(panel);
  main.attachShadow({ mode: "open" }).append(resolver);
  root.attachShadow({ mode: "open" }).append(main);
  document.body.append(root);
  return panel;
};
