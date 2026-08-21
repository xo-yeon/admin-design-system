import { Header } from "../react/Header";
import styles from "../styles/components/header.css?inline";
import { dispatchDsEvent } from "./events";
import { ReactCustomElement, registerElement } from "./ReactCustomElement";

export class DsHeaderElement extends ReactCustomElement {
  static observedAttributes = ["heading", "description", "menu-button", "menu-expanded"];
  protected get componentStyles() { return styles; }
  protected renderReact() {
    return (
      <Header
        part="header"
        heading={this.getAttribute("heading") ?? undefined}
        description={this.getAttribute("description") ?? undefined}
        menuButton={this.hasAttribute("menu-button")}
        menuExpanded={this.hasAttribute("menu-expanded")}
        actions={this.querySelector('[slot="actions"]') ? <slot name="actions" /> : undefined}
        onMenuToggle={(expanded) => {
          this.toggleAttribute("menu-expanded", expanded);
          dispatchDsEvent(this, "ds-menu-toggle", { expanded });
        }}
      />
    );
  }
}

registerElement("ds-header", DsHeaderElement);
