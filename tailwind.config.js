import { createRequire } from 'module';

const require = createRequire(import.meta.url);


export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'blue-900': '#1e3a8a',
        'blue-400': '#60a5fa',
      },
    },
  },
  variants: {
    extend: {},
  },
  plugins: [],
};
