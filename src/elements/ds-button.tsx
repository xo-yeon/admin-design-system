import { Button, type ButtonVariant } from "../react/Button";
import buttonStyles from "../styles/components/button.css?inline";
import { ReactCustomElement, registerElement } from "./ReactCustomElement";

export class DsButtonElement extends ReactCustomElement {
  static observedAttributes = ["variant", "disabled", "type", "aria-label"];

  protected get componentStyles() {
    return buttonStyles;
  }

  protected renderReact() {
    const variant = (this.getAttribute("variant") ?? "primary") as ButtonVariant;
    const type = (this.getAttribute("type") ?? "button") as "button" | "submit" | "reset";

    return (
      <Button
        variant={variant}
        type={type}
        part="button"
        disabled={this.hasAttribute("disabled")}
        aria-label={this.getAttribute("aria-label") ?? undefined}
      >
        <slot />
      </Button>
    );
  }
}

registerElement("ds-button", DsButtonElement);
