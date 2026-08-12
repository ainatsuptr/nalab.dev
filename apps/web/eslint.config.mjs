import nextJsConfig from "@workspace/eslint-config/next";

/** @type {import("eslint").Linter.Config[]} */
const eslintConfig = [
  {
    ignores: [".next/**", "node_modules/**", "next-env.d.ts"],
  },
  ...nextJsConfig,
];

export default eslintConfig;
