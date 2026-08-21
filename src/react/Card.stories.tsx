import type { Meta, StoryObj } from "@storybook/react-vite";
import { Card } from "./Card";

const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  args: { heading: "이번 달 주문", description: "지난달 대비 12% 증가", children: "총 주문 1,284건", style: { width: 360 } },
} satisfies Meta<typeof Card>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Interactive: Story = { args: { interactive: true, selected: true, footer: "상세 보기" } };
