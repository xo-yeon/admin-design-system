import { Modal } from "../react/Modal";
import buttonStyles from "../styles/components/button.css?inline";
import modalStyles from "../styles/components/modal.css?inline";
import { ReactCustomElement, registerElement } from "./ReactCustomElement";

export class DsModalElement extends ReactCustomElement {
  static observedAttributes = ["open", "heading"];

  protected get componentStyles() {
    return `${buttonStyles}\n${modalStyles}`;
  }

  get open() {
    return this.hasAttribute("open");
  }

  set open(nextOpen: boolean) {
    this.toggleAttribute("open", nextOpen);
  }

  protected renderReact() {
    return (
      <Modal
        open={this.open}
        heading={this.getAttribute("heading") ?? "알림"}
        portalTarget={this.shadowRoot ?? undefined}
        onClose={() => {
          this.open = false;
          this.dispatchEvent(
            new CustomEvent("ds-close", { bubbles: true, composed: true }),
          );
        }}
      >
        <slot />
      </Modal>
    );
  }
}

registerElement("ds-modal", DsModalElement);
