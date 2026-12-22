import ts from "typescript-eslint";
export default ts.config(
  { files: ["**/*.ts", "**/*.tsx"], extends: [...ts.configs.recommended] },
  {
    files: ["*.mjs"],
    rules: {
      "no-unused-vars": "error",
      "no-undef": "off",
      "no-unreachable": "error",
      "no-dupe-keys": "error",
    },
  },
);
