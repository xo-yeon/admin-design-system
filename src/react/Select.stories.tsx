import type { Meta, StoryObj } from "@storybook/react-vite";
import { Select } from "./Select";

const meta = {
  title: "Components/Select",
  component: Select,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  args: {
    label: "상태",
    placeholder: "상태를 선택하세요",
    options: [
      { value: "active", label: "활성" },
      { value: "inactive", label: "비활성" },
    ],
  },
} satisfies Meta<typeof Select>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Error: Story = { args: { error: "상태를 선택해 주세요." } };
export const Disabled: Story = { args: { disabled: true } };
