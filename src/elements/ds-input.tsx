import { Input } from "../react/Input";
import type { ChangeEvent } from "react";
import inputStyles from "../styles/components/input.css?inline";
import { ReactCustomElement, registerElement } from "./ReactCustomElement";
import { dispatchDsEvent } from "./events";

export class DsInputElement extends ReactCustomElement {
  static formAssociated = true;
  static observedAttributes = [
    "label",
    "value",
    "placeholder",
    "name",
    "type",
    "autocomplete",
    "readonly",
    "minlength",
    "maxlength",
    "disabled",
    "required",
    "error",
  ];

  private internals = this.attachInternals?.() ?? null;
  private initialValue: string | null = null;

  protected get componentStyles() {
    return inputStyles;
  }

  get value() {
    return this.getAttribute("value") ?? "";
  }

  set value(nextValue: string) {
    this.setAttribute("value", nextValue);
  }

  connectedCallback() {
    if (this.initialValue === null) this.initialValue = this.value;
    super.connectedCallback();
    this.internals?.setFormValue?.(this.value);
  }

  formResetCallback() {
    this.value = this.initialValue ?? "";
    this.internals?.setFormValue?.(this.value);
  }

  protected renderReact() {
    return (
      <Input
        part="input"
        label={this.getAttribute("label") ?? undefined}
        value={this.value}
        placeholder={this.getAttribute("placeholder") ?? undefined}
        name={this.getAttribute("name") ?? undefined}
        type={this.getAttribute("type") ?? "text"}
        autoComplete={this.getAttribute("autocomplete") ?? undefined}
        readOnly={this.hasAttribute("readonly")}
        minLength={this.hasAttribute("minlength") ? Number(this.getAttribute("minlength")) : undefined}
        maxLength={this.hasAttribute("maxlength") ? Number(this.getAttribute("maxlength")) : undefined}
        disabled={this.hasAttribute("disabled")}
        required={this.hasAttribute("required")}
        error={this.getAttribute("error") ?? undefined}
        onChange={(event: ChangeEvent<HTMLInputElement>) => {
          const value = event.currentTarget.value;
          this.value = value;
          this.internals?.setFormValue?.(value);
          dispatchDsEvent(this, "ds-change", {
            value,
            name: this.getAttribute("name") ?? "",
          });
        }}
      />
    );
  }
}

registerElement("ds-input", DsInputElement);
