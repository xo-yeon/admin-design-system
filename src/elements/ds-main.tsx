import { Main } from "../react/Main";
import styles from "../styles/components/main.css?inline";
import { ReactCustomElement, registerElement } from "./ReactCustomElement";

export class DsMainElement extends ReactCustomElement {
  static observedAttributes = ["max-width", "no-padding"];
  protected get componentStyles() { return styles; }
  protected renderReact() {
    return <Main part="main" maxWidth={(this.getAttribute("max-width") ?? "lg") as "none" | "sm" | "md" | "lg"} padded={!this.hasAttribute("no-padding")}><slot /></Main>;
  }
}
registerElement("ds-main", DsMainElement);
