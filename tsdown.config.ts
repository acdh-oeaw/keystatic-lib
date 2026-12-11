import { defineConfig } from "tsdown";

export default defineConfig({
	attw: {
		level: "error",
	},
	clean: true,
	deps: {
		neverBundle: ["mdx/types.js"],
	},
	dts: true,
	entry: ["./src/**/*.ts", "./src/**/*.tsx", "!./src/**/*.test.ts"],
	fixedExtension: false,
	format: ["esm"],
	minify: false,
	sourcemap: true,
	treeshake: true,
	unbundle: true,
});
