import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input } from "./Input";

const meta = {
  title: "Components/Input",
  component: Input,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    label: "이름",
    placeholder: "이름을 입력하세요",
    disabled: false,
    required: false,
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithValue: Story = {
  args: {
    defaultValue: "홍길동",
  },
};

export const Error: Story = {
  args: {
    defaultValue: "잘못된 값",
    error: "사용할 수 없는 이름입니다.",
  },
};

export const Disabled: Story = {
  args: {
    defaultValue: "수정할 수 없음",
    disabled: true,
  },
};
