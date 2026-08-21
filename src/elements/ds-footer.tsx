import { Footer } from "../react/Footer";
import styles from "../styles/components/footer.css?inline";
import { ReactCustomElement, registerElement } from "./ReactCustomElement";

export class DsFooterElement extends ReactCustomElement {
  static observedAttributes = ["copyright"];
  protected get componentStyles() { return styles; }
  protected renderReact() {
    return (
      <Footer
        part="footer"
        actions={this.querySelector('[slot="actions"]') ? <slot name="actions" /> : undefined}
      >
        <slot>{this.getAttribute("copyright") ?? undefined}</slot>
      </Footer>
    );
  }
}
registerElement("ds-footer", DsFooterElement);
