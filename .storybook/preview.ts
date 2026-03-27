import type { Preview } from '@storybook/nextjs-vite'
import "../app/globals.css";

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    // ✅ Accessibility config (global)
    a11y: {
      test: 'error', // 🔥 fail CI if accessibility issues found
    },

    // ✅ Optional: better UI testing consistency
    layout: 'centered', // or 'fullscreen' based on your use case

    // ✅ Optional: backgrounds for visual testing
    backgrounds: {
      default: 'light',
      values: [
        { name: 'light', value: '#ffffff' },
        { name: 'dark', value: '#1a1a1a' },
      ],
    },
  },
};

export default preview;