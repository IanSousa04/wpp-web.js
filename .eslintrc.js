module.exports = {
  env: {
    browser: true,
    es2020: true,
    node: true,
    jest: true,
  },
  plugins: ["@typescript-eslint", "prettier"],
  extends: [
    "plugin:@typescript-eslint/recommended",
    "prettier/@typescript-eslint",
    "prettier/standard",
  ],
  parser: "@typescript-eslint/parser",
  parserOptions: {
    ecmaVersion: 11,
    sourceType: "module",
  },
  rules: {
    "prettier/prettier": "error",
    "@typescript-eslint/explicit-function-return-type": "off",
    "@typescript-eslint/explicit-module-boundary-types": "off",
    "space-before-function-paren": 0,
    eqeqeq: ["error", "always"],
    semi: "off",
    "max-len": [
      "warn",
      { code: 100, tabWidth: 2, ignoreUrls: true, ignoreComments: true },
    ],
  },
  settings: {
    "import/resolver": {
      typescript: {},
    },
  },
};
