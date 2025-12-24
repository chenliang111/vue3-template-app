import js from "@eslint/js"
import globals from "globals"
import tseslint from "typescript-eslint"
import pluginVue from "eslint-plugin-vue"
import { defineConfig, globalIgnores } from "eslint/config"

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts,vue}"],
    plugins: { js },
    extends: ["js/recommended"],
    languageOptions: { globals: globals.browser },
  },
  tseslint.configs.recommended,
  pluginVue.configs["flat/essential"],
  {
    files: ["**/*.vue"],
    languageOptions: { parserOptions: { parser: tseslint.parser } },
  },
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts,vue}"],
    rules: {
      // 核心：关闭 ESLint 原生未定义变量检查
      "no-undef": "off",
    },
  },
  {
    files: ["**/*.vue"],
    rules: {
      "vue/multi-word-component-names": [
        "error",
        { ignores: ["index", "without"] },
      ],
    },
  },
  {
    rules: {
      // 禁用any警告
      "@typescript-eslint/no-explicit-any": "off",
    },
  },
  globalIgnores([
    ".config/",
    "dist",
    "public",
    ".husky",
    ".vscode",
    ".idea",
    "*.sh",
    "*.md",
  ]),
])
