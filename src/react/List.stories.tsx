import type { Meta, StoryObj } from "@storybook/react-vite";
import { List } from "./List";

const meta = {
  title: "Components/List",
  component: List,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  args: {
    selectable: true,
    style: { width: 360 },
    children: [
      <li key="users" data-value="users">사용자 관리</li>,
      <li key="roles" data-value="roles">권한 관리</li>,
      <li key="logs" data-value="logs">접속 기록</li>,
    ],
  },
} satisfies Meta<typeof List>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
