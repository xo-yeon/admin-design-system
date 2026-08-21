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
        { name: "canvas", value: "#f8f7fa" },
        { name: "surface", value: "#ffffff" },
        { name: "brand", value: "#7367f0" },
        { name: "dark", value: "#2f2b3a" },
      ],
    },
    options: {
      storySort: {
        order: ["시작하기", "Components", "Layouts"],
      },
    },
  },
};

export default preview;
