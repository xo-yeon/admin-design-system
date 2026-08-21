import { Select, type SelectOption } from "../react/Select";
import selectStyles from "../styles/components/select.css?inline";
import { dispatchDsEvent } from "./events";
import { ReactCustomElement, registerElement } from "./ReactCustomElement";

export class DsSelectElement extends ReactCustomElement {
  static formAssociated = true;
  static observedAttributes = [
    "label", "value", "name", "placeholder", "disabled", "required", "error",
  ];

  private internals = this.attachInternals?.() ?? null;
  private optionObserver: MutationObserver | null = null;
  private initialValue: string | null = null;

  protected get componentStyles() { return selectStyles; }

  get value() { return this.getAttribute("value") ?? ""; }
  set value(nextValue: string) { this.setAttribute("value", nextValue); }

  connectedCallback() {
    if (this.initialValue === null) this.initialValue = this.value;
    super.connectedCallback();
    this.optionObserver ??= new MutationObserver(() => this.updateReact());
    this.optionObserver.observe(this, { childList: true, subtree: true, attributes: true });
    this.internals?.setFormValue?.(this.value);
  }

  formResetCallback() {
    this.value = this.initialValue ?? "";
    this.internals?.setFormValue?.(this.value);
  }

  disconnectedCallback() {
    this.optionObserver?.disconnect();
    super.disconnectedCallback();
  }

  protected renderReact() {
    const options: SelectOption[] = Array.from(
      this.querySelectorAll<HTMLOptionElement>(":scope > option"),
    ).map(
      (option) => ({
        value: option.value,
        label: option.label || option.textContent?.trim() || option.value,
        disabled: option.disabled,
      }),
    );

    return (
      <Select
        part="select"
        label={this.getAttribute("label") ?? undefined}
        name={this.getAttribute("name") ?? undefined}
        value={this.value}
        placeholder={this.getAttribute("placeholder") ?? undefined}
        disabled={this.hasAttribute("disabled")}
        required={this.hasAttribute("required")}
        error={this.getAttribute("error") ?? undefined}
        options={options}
        onChange={(event) => {
          const select = event.currentTarget;
          this.value = select.value;
          this.internals?.setFormValue?.(select.value);
          dispatchDsEvent(this, "ds-change", {
            value: select.value,
            label: select.selectedOptions[0]?.textContent?.trim() ?? "",
            name: this.getAttribute("name") ?? "",
          });
        }}
      />
    );
  }
}

registerElement("ds-select", DsSelectElement);
