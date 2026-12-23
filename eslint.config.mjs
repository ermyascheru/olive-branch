import parser from "@typescript-eslint/parser";
export default [
  {
    files: ["**/*.{ts,tsx,mjs}"],
    ignores: ["**/dist/**", "tests/legacy/**"],
    languageOptions: { parser },
    rules: {
      "no-debugger": "error",
      "no-duplicate-imports": "error",
      "no-constant-condition": "error",
      "no-unreachable": "error",
      "no-dupe-keys": "error",
      "no-eval": "error",
      "no-throw-literal": "error",
      "no-async-promise-executor": "error",
    },
  },
];
