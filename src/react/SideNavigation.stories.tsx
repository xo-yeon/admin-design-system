import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { SideNavigation } from "./SideNavigation";

const meta = {
  title: "Layouts/SideNavigation",
  component: SideNavigation,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  render: (args) => {
    const [collapsed, setCollapsed] = useState(false);
    return <div style={{ height: 560 }}><SideNavigation {...args} collapsed={collapsed} onCollapsedChange={setCollapsed} /></div>;
  },
  args: { brand: "Admin", footer: "관리자 계정", children: <ListExample /> },
} satisfies Meta<typeof SideNavigation>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};

function ListExample() { return <div><a href="#dashboard" aria-current="page">대시보드</a><a href="#users">사용자</a><a href="#settings">설정</a></div>; }
