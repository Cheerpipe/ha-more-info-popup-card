import { readFileSync, writeFileSync } from "node:fs";
import * as esbuild from "esbuild";

const pkg = JSON.parse(
  readFileSync(new URL("./package.json", import.meta.url)),
);
const watch = process.argv.includes("--watch");

const options = {
  entryPoints: ["src/more-info-popup-card.ts"],
  // HACS asks for a file named after the repository.
  outfile: "dist/ha-more-info-popup-card.js",
  bundle: true,
  format: "esm",
  target: "es2022",
  minify: !watch,
  sourcemap: "linked",
  // The licenses of what is bundled ask to keep their notices.
  banner: {
    js: `/*! More-Info Popup Card, MIT License. Contains code derived from the Home
 * Assistant frontend (modified) and Material Design Icons, both under the
 * Apache License 2.0. See NOTICE and LICENSE-APACHE in
 * https://github.com/Cheerpipe/ha-more-info-popup-card */`,
  },
  legalComments: "eof",
  define: { __VERSION__: JSON.stringify(pkg.version) },
  logLevel: "info",
};

// The name used up to 0.21.2. Dashboards in YAML mode list the resource by hand,
// and HACS can't update that URL for them, so the old one keeps working.
writeFileSync(
  new URL("./dist/more-info-popup-card.js", import.meta.url),
  'import "./ha-more-info-popup-card.js";\n',
);

if (watch) {
  const ctx = await esbuild.context(options);
  await ctx.watch();
} else {
  await esbuild.build(options);
}
