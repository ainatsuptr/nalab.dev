import nextJsConfig from "@workspace/eslint-config/next";

/** @type {import("eslint").Linter.Config[]} */
const config = [
  {
    ignores: ["eslint.config.js", "node_modules/**", "dist/**"],
  },
  ...nextJsConfig,
  {
    settings: {
      next: {
        rootDir: false,
      },
    },
    rules: {
      "@next/next/no-html-link-for-pages": "off",
    },
  },
];

export default config;
