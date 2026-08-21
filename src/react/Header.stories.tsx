import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./Button";
import { Header } from "./Header";

const meta = {
  title: "Layouts/Header",
  component: Header,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  args: { heading: "사용자 관리", description: "사용자 정보와 권한을 관리합니다.", menuButton: true, actions: <Button>사용자 추가</Button> },
} satisfies Meta<typeof Header>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
