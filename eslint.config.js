import globals from 'globals';
import pluginJs from '@eslint/js';
import tseslint from 'typescript-eslint';
import pluginVue from 'eslint-plugin-vue';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';
// npx eslint --inspect-config

export default [
  {
    files: ['**/*.{js,mjs,cjs,ts,vue}'],
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
  },
  // JS 推薦的 eslint 規則
  { ...pluginJs.configs.recommended },
  // TS 推薦的 eslint 規則
  {
    ...tseslint.configs.recommended[0],
    rules: {
      ...tseslint.configs.recommended[0].rules,
      '@typescript-eslint/no-explicit-any': 'warn',
    },
  },
  // Vue 推薦的 eslint 規則
  ...pluginVue.configs['flat/recommended'],
  // Prettier 推薦的 eslint 規則
  eslintPluginPrettierRecommended,
  // 自定義規則
  {
    rules: {
      'no-unused-vars': [
        'error',
        // { argsIgnorePattern: '^_' },
        { varsIgnorePattern: '^(cn|_)$' },
      ],
      'vue/multi-word-component-names': 'off',
      'vue/require-default-prop': 'off',
      // 'vue/define-props-destructuring': 'off',
      'prettier/prettier': 'error',
      'vue/block-order': ['error', { order: ['template', 'script', 'style'] }],
      // 解決 LF / CRLF 的問題
      // 最根本解法是：在拉專案前輸入 git config --global core.autocrlf false
    },
  },
  // 對 Vue 文件使用特定的解析器
  {
    files: ['**/*.vue'],
    languageOptions: { parserOptions: { parser: tseslint.parser } },
  },
  // 將 shadcn-vue 的規則關閉
  {
    files: ['src/components/ui/**/*.{js,vue}'],
    rules: { 'vue/block-order': 'off' },
  },
  {
    ignores: [
      '**/node_modules/',
      '.git/',
      '**/dist/',
      '**/build/',
      '**/types/',
    ],
  },
];
