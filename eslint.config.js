import js from "@eslint/js";
import tseslint from "typescript-eslint";
import reactHooks from "eslint-plugin-react-hooks";
import boundaries from "eslint-plugin-boundaries";

const elements = [
  {
    type: "feature",
    pattern: "src/features/*",
    partialMatch: false,
    capture: ["feature"],
  },
  { type: "shared", pattern: "src/shared", partialMatch: false },
  { type: "config", pattern: "src/config", partialMatch: false },
  { type: "app", pattern: "src/app", partialMatch: false },
];

const boundaryPolicies = {
  default: "disallow",
  policies: [
    {
      from: { element: { type: "app" } },
      allow: { to: { element: { types: ["feature", "shared", "config", "app"] } } },
    },
    {
      from: { element: { type: "feature" } },
      allow: { to: { element: { types: ["shared", "config"] } } },
    },
    {
      from: { element: { type: "shared" } },
      allow: { to: { element: { type: "config" } } },
    },
  ],
};

export default tseslint.config(
  {
    ignores: ["dist/**", "node_modules/**", "public/**", "coverage/**"],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ["src/**/*.{ts,tsx}"],
    plugins: {
      "react-hooks": reactHooks,
      boundaries,
    },
    settings: {
      "boundaries/elements": elements,
      "boundaries/include": ["src/**/*"],
      "import/resolver": {
        node: {
          extensions: [".js", ".jsx", ".ts", ".tsx", ".json"],
        },
      },
    },
    rules: {
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "error",
      "boundaries/dependencies": ["error", boundaryPolicies],
      "boundaries/no-unknown-files": "error",
    },
  },
  {
    files: ["tests/**/*.ts"],
    rules: {
      "@typescript-eslint/no-unused-vars": "off",
    },
  },
);
