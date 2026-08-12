import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./Button";

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    children: "저장",
    variant: "primary",
    disabled: false,
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "outlined", "subtle", "white", "secondary", "danger"],
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};

export const Outlined: Story = {
  args: {
    variant: "outlined",
    children: "자세히 보기",
  },
};

export const Subtle: Story = {
  args: {
    variant: "subtle",
    children: "필터",
  },
};

export const White: Story = {
  args: {
    variant: "white",
    children: "계정 보기",
  },
  parameters: {
    backgrounds: { default: "brand" },
  },
};

export const Secondary: Story = {
  args: {
    variant: "secondary",
    children: "취소",
  },
};

export const Danger: Story = {
  args: {
    variant: "danger",
    children: "삭제",
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
      <Button variant="primary">저장</Button>
      <Button variant="outlined">자세히 보기</Button>
      <Button variant="subtle">필터</Button>
      <Button variant="white">계정 보기</Button>
      <Button variant="secondary">취소</Button>
      <Button variant="danger">삭제</Button>
    </div>
  ),
};
