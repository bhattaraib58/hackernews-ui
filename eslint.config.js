import js from '@eslint/js';
import stylistic from '@stylistic/eslint-plugin';
import globals from 'globals';
import jsdoc from 'eslint-plugin-jsdoc';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import hooks from 'eslint-plugin-react-hooks';
import refresh from 'eslint-plugin-react-refresh';
import prettier from 'eslint-config-prettier';
import { defineConfig } from 'eslint/config';

const spacedStatements = [
  'function',
  { selector: '[declaration.type="FunctionDeclaration"]' },
  { selector: 'ExpressionStatement[expression.callee.name=/^use([A-Z0-9]|$)/]' },
  { selector: 'ExpressionStatement[expression.callee.property.name=/^use([A-Z0-9]|$)/]' }
];

export default defineConfig(
  { ignores: ['dist/**', 'coverage/**', 'build/**', 'public/api-docs/**', '**/*{.,-}min.js'] },
  js.configs.recommended,
  prettier,
  {
    plugins: { jsdoc, '@stylistic': stylistic },
    rules: {
      'array-callback-return': 'error',
      curly: ['error', 'all'],
      'default-case-last': 'error',
      eqeqeq: ['error', 'always'],
      'no-console': ['error', { allow: ['warn', 'error'] }],
      'no-duplicate-imports': 'error',
      'no-else-return': 'error',
      'no-implicit-coercion': 'error',
      'no-lonely-if': 'error',
      'no-nested-ternary': 'error',
      'no-param-reassign': 'error',
      'no-promise-executor-return': 'error',
      'no-return-assign': ['error', 'always'],
      'no-shadow': 'error',
      'no-template-curly-in-string': 'error',
      'no-unneeded-ternary': ['error', { defaultAssignment: false }],
      'no-use-before-define': ['error', { functions: false }],
      'no-var': 'error',
      'object-shorthand': ['error', 'methods'],
      'prefer-const': 'error',
      'jsdoc/require-description-complete-sentence': 'error',
      '@stylistic/padding-line-between-statements': [
        'error',
        { blankLine: 'always', prev: 'import', next: '*' },
        { blankLine: 'any', prev: 'import', next: 'import' },
        { blankLine: 'always', prev: '*', next: ['return', 'throw', ...spacedStatements] },
        { blankLine: 'always', prev: spacedStatements, next: '*' }
      ],
      'no-restricted-syntax': [
        'error',
        {
          selector: "CallExpression[callee.name='require']",
          message: 'Please use ES6-style imports instead of require().'
        }
      ]
    }
  },
  {
    files: ['src/**/*.{js,jsx}'],
    languageOptions: { globals: globals.browser, parserOptions: { ecmaFeatures: { jsx: true } } },
    extends: [jsxA11y.flatConfigs.recommended, hooks.configs.flat.recommended, refresh.configs.vite],
    rules: {
      'jsdoc/require-jsdoc': [
        'error',
        {
          enableFixer: false,
          require: { FunctionDeclaration: true, MethodDefinition: true },
          contexts: ['VariableDeclarator > ArrowFunctionExpression', 'VariableDeclarator > FunctionExpression']
        }
      ],
      'jsdoc/require-description': 'error',
      'jsdoc/require-param': ['error', { enableFixer: false }],
      'jsdoc/require-param-type': 'error',
      'jsdoc/require-param-description': 'error',
      'jsdoc/check-param-names': 'error',
      'jsdoc/require-returns': ['error', { forceReturnsWithAsync: true, enableFixer: false }],
      'jsdoc/require-returns-type': 'error',
      'jsdoc/require-returns-description': 'error'
    }
  }
);
