import { DateTime, type DateTimeMode } from "../react/DateTime";
import inputStyles from "../styles/components/input.css?inline";
import { dispatchDsEvent } from "./events";
import { ReactCustomElement, registerElement } from "./ReactCustomElement";

export class DsDateTimeElement extends ReactCustomElement {
  static formAssociated = true;
  static observedAttributes = [
    "label", "value", "name", "mode", "min", "max", "disabled", "required", "error",
  ];
  private internals = this.attachInternals?.() ?? null;
  private initialValue: string | null = null;

  protected get componentStyles() { return inputStyles; }
  get value() { return this.getAttribute("value") ?? ""; }
  set value(nextValue: string) { this.setAttribute("value", nextValue); }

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
      <DateTime
        part="input"
        label={this.getAttribute("label") ?? undefined}
        name={this.getAttribute("name") ?? undefined}
        mode={(this.getAttribute("mode") ?? "datetime-local") as DateTimeMode}
        value={this.value}
        min={this.getAttribute("min") ?? undefined}
        max={this.getAttribute("max") ?? undefined}
        disabled={this.hasAttribute("disabled")}
        required={this.hasAttribute("required")}
        error={this.getAttribute("error") ?? undefined}
        onChange={(event) => {
          const value = event.currentTarget.value;
          this.value = value;
          this.internals?.setFormValue?.(value);
          dispatchDsEvent(this, "ds-change", {
            value,
            name: this.getAttribute("name") ?? "",
            mode: this.getAttribute("mode") ?? "datetime-local",
          });
        }}
      />
    );
  }
}

registerElement("ds-date-time", DsDateTimeElement);
