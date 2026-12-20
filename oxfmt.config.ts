import { defineConfig } from 'oxfmt';

export default defineConfig({
  ignorePatterns: ['pnpm-lock.yaml'],
  useTabs: false,
  tabWidth: 2,
  singleQuote: true,
  sortPackageJson: true,
  astro: true,
});
