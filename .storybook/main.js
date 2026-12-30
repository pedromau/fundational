/** @type { import('@storybook/html-vite').StorybookConfig } */
export default {
  framework: '@storybook/html-vite',
  addons: ['@storybook/addon-docs'],
  stories: ['../src/**/*.mdx', '../src/**/*.stories.js'],
  // a quieter frame (2026-12-07, an idea from Ingot UI): no tools the catalogue doesn't use (the measure,
  // outline and background tools; the Actions and Interactions panels stayed empty on every story)
  features: { actions: false, interactions: false, backgrounds: false, measure: false, outline: false },
};
