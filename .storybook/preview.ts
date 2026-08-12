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
      default: "white",
      values: [
        { name: "white", value: "#ffffff" },
        { name: "soft", value: "#f8f7fb" },
        { name: "brand", value: "#7132f5" },
        { name: "dark", value: "#101114" },
      ],
    },
  },
};

export default preview;
