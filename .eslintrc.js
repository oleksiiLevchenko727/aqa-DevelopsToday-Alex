module.exports = {
  parser: '@typescript-eslint/parser',
  
  env: {
    browser: true,
    node: true,
  },
  
  extends: [
    'plugin:@typescript-eslint/recommended', 
    'prettier',
    'plugin:prettier/recommended', 
  ],
  overrides: [
    {
      files: ['**/*.spec.ts'], 
      env: {
        'playwright/test': true,
      },
    },
  ],
  
  parserOptions: {
    
    ecmaFeatures: {
      jsx: true,
    },
  
    ecmaVersion: 2020, 
    sourceType: 'module',
  },
  
  rules: {

    '@typescript-eslint/no-explicit-any': 'off', 
    '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }], 
  },
};