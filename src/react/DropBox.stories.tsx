import type { Meta, StoryObj } from "@storybook/react-vite";
import { DropBox } from "./DropBox";

const meta = {
  title: "Components/DropBox",
  component: DropBox,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  args: { label: "첨부 파일", hint: "PNG, JPG 또는 PDF · 최대 10MB", multiple: true },
} satisfies Meta<typeof DropBox>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Disabled: Story = { args: { disabled: true } };
