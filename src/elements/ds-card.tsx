import { Card } from "../react/Card";
import cardStyles from "../styles/components/card.css?inline";
import { ReactCustomElement, registerElement } from "./ReactCustomElement";

export class DsCardElement extends ReactCustomElement {
  static observedAttributes = ["heading", "description", "interactive", "selected"];
  protected get componentStyles() { return cardStyles; }

  protected renderReact() {
    return (
      <Card
        part="card"
        heading={this.getAttribute("heading") ?? undefined}
        description={this.getAttribute("description") ?? undefined}
        interactive={this.hasAttribute("interactive")}
        selected={this.hasAttribute("selected")}
        footer={this.querySelector('[slot="footer"]') ? <slot name="footer" /> : undefined}
      >
        <slot />
      </Card>
    );
  }
}

registerElement("ds-card", DsCardElement);
