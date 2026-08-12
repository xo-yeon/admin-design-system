import type { Preview } from "@storybook/react-vite";
import "../src/styles/react.css";
import "./preview.css";

const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: "^on[A-Z].*" },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
      expanded: true,
    },
    backgrounds: {
      default: "canvas",
      values: [
        { name: "canvas", value: "#f4f6fa" },
        { name: "white", value: "#ffffff" },
        { name: "dark", value: "#172033" },
      ],
    },
  },
};

export default preview;
