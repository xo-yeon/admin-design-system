import type { Meta, StoryObj } from "@storybook/react-vite";
import { Card } from "./Card";
import { Main } from "./Main";

const meta = {
  title: "Layouts/Main",
  component: Main,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  args: { maxWidth: "lg", padded: true, children: <Card heading="메인 콘텐츠">페이지 콘텐츠 영역입니다.</Card> },
  argTypes: { maxWidth: { control: "select", options: ["none", "sm", "md", "lg"] } },
} satisfies Meta<typeof Main>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
