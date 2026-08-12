import { StrictMode, useState, type ChangeEvent } from "react";
import { createRoot } from "react-dom/client";
import { Button, Input, Modal } from "../react";
import "./playground.css";

function Playground() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");

  return (
    <main className="playground">
      <p className="eyebrow">React authoring environment</p>
      <h1>Admin Design System</h1>
      <p>같은 React 컴포넌트가 React API와 ds-* Web Component API로 배포됩니다.</p>

      <section className="panel">
        <Input
          label="이름"
          placeholder="이름을 입력하세요"
          value={name}
          onChange={(event: ChangeEvent<HTMLInputElement>) => setName(event.currentTarget.value)}
        />
        <Button variant="primary" onClick={() => setOpen(true)}>
          모달 열기
        </Button>
      </section>

      <Modal open={open} heading="저장 확인" onClose={() => setOpen(false)}>
        <p>{name || "입력된 이름이 없습니다."}</p>
      </Modal>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Playground />
  </StrictMode>,
);
