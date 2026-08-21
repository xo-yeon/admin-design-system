import { Spinner, type SpinnerSize } from "../react/Spinner";
import spinnerStyles from "../styles/components/spinner.css?inline";
import { ReactCustomElement, registerElement } from "./ReactCustomElement";

export class DsSpinnerElement extends ReactCustomElement {
  static observedAttributes = ["label", "size"];
  protected get componentStyles() { return spinnerStyles; }
  protected renderReact() {
    return <Spinner part="spinner" label={this.getAttribute("label") ?? undefined} size={(this.getAttribute("size") ?? "md") as SpinnerSize} />;
  }
}

registerElement("ds-spinner", DsSpinnerElement);
