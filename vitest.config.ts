import { transform } from "esbuild";
import { defineConfig, type Plugin } from "vitest/config";

/** Compiles the decorators of the components, as `build.mjs` does. */
const components: Plugin = {
  name: "components",
  enforce: "pre",
  transform: (code, id) =>
    /\/src\/.*\.ts$/.test(id) && code.includes(" accessor ")
      ? transform(code, {
          loader: "ts",
          target: "es2022",
          sourcemap: true,
          sourcefile: id,
        })
      : undefined,
};

export default defineConfig({
  plugins: [components],
  define: { __VERSION__: JSON.stringify("test") },
  test: { environment: "happy-dom", include: ["test/**/*.test.ts"] },
});
