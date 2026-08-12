import { Input } from "../react/Input";
import type { ChangeEvent } from "react";
import inputStyles from "../styles/components/input.css?inline";
import { ReactCustomElement, registerElement } from "./ReactCustomElement";

export class DsInputElement extends ReactCustomElement {
  static formAssociated = true;
  static observedAttributes = [
    "label",
    "value",
    "placeholder",
    "disabled",
    "required",
    "error",
  ];

  private internals = this.attachInternals?.() ?? null;

  protected get componentStyles() {
    return inputStyles;
  }

  get value() {
    return this.getAttribute("value") ?? "";
  }

  set value(nextValue: string) {
    this.setAttribute("value", nextValue);
  }

  protected renderReact() {
    return (
      <Input
        part="input"
        label={this.getAttribute("label") ?? undefined}
        value={this.value}
        placeholder={this.getAttribute("placeholder") ?? undefined}
        disabled={this.hasAttribute("disabled")}
        required={this.hasAttribute("required")}
        error={this.getAttribute("error") ?? undefined}
        onChange={(event: ChangeEvent<HTMLInputElement>) => {
          const value = event.currentTarget.value;
          this.value = value;
          this.internals?.setFormValue(value);
          this.dispatchEvent(
            new CustomEvent("ds-change", {
              detail: { value },
              bubbles: true,
              composed: true,
            }),
          );
        }}
      />
    );
  }
}

registerElement("ds-input", DsInputElement);
