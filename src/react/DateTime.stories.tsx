import type { Meta, StoryObj } from "@storybook/react-vite";
import { DateTime } from "./DateTime";

const meta = {
  title: "Components/DateTime",
  component: DateTime,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  args: { label: "예약 일시", mode: "datetime-local" },
  argTypes: { mode: { control: "select", options: ["date", "time", "datetime-local"] } },
} satisfies Meta<typeof DateTime>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const DateOnly: Story = { args: { mode: "date", label: "시작일" } };
