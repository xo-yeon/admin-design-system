import { createRoot, type Root } from "react-dom/client";
import type { ReactNode } from "react";
import "../theme";

export abstract class ReactCustomElement extends HTMLElement {
  private reactRoot: Root | null = null;
  private mountPoint: HTMLDivElement | null = null;

  protected abstract get componentStyles(): string;
  protected abstract renderReact(): ReactNode;

  connectedCallback() {
    const shadowRoot = this.shadowRoot ?? this.attachShadow({ mode: "open" });

    if (!this.mountPoint) {
      const style = document.createElement("style");
      style.textContent = this.componentStyles;
      this.mountPoint = document.createElement("div");
      this.mountPoint.setAttribute("part", "root");
      shadowRoot.append(style, this.mountPoint);
    }

    if (!this.reactRoot) this.reactRoot = createRoot(this.mountPoint);
    this.updateReact();
  }

  disconnectedCallback() {
    this.reactRoot?.unmount();
    this.reactRoot = null;
  }

  attributeChangedCallback() {
    this.updateReact();
  }

  protected updateReact() {
    this.reactRoot?.render(this.renderReact());
  }
}

export function registerElement(name: string, elementClass: CustomElementConstructor) {
  if (!customElements.get(name)) customElements.define(name, elementClass);
}
