import { useEffect, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./Button";
import { Modal, type ModalProps } from "./Modal";

function ModalPreview(args: ModalProps) {
  const [open, setOpen] = useState(args.open);

  useEffect(() => {
    setOpen(args.open);
  }, [args.open]);

  return (
    <>
      <Button onClick={() => setOpen(true)}>모달 열기</Button>
      <Modal {...args} open={open} onClose={() => setOpen(false)} />
    </>
  );
}

const meta = {
  title: "Components/Modal",
  component: Modal,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    open: true,
    heading: "저장 확인",
    children: "변경한 내용을 저장하시겠습니까?",
  },
  render: (args) => <ModalPreview {...args} />,
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const LongContent: Story = {
  args: {
    heading: "사용자 권한 변경",
    children:
      "권한을 변경하면 해당 사용자가 접근할 수 있는 메뉴와 데이터 범위가 즉시 변경됩니다.",
  },
};
