import { SideNavigation } from "../react/SideNavigation";
import styles from "../styles/components/side-navigation.css?inline";
import { dispatchDsEvent } from "./events";
import { ReactCustomElement, registerElement } from "./ReactCustomElement";

export class DsSideNavigationElement extends ReactCustomElement {
  static observedAttributes = ["label", "collapsed"];
  protected get componentStyles() { return styles; }
  get collapsed() { return this.hasAttribute("collapsed"); }
  set collapsed(value: boolean) { this.toggleAttribute("collapsed", value); }
  protected renderReact() {
    return (
      <SideNavigation
        part="navigation"
        label={this.getAttribute("label") ?? undefined}
        collapsed={this.collapsed}
        brand={this.querySelector('[slot="brand"]') ? <slot name="brand" /> : undefined}
        footer={this.querySelector('[slot="footer"]') ? <slot name="footer" /> : undefined}
        onCollapsedChange={(collapsed) => {
          this.collapsed = collapsed;
          dispatchDsEvent(this, "ds-toggle", { collapsed });
        }}
      ><slot /></SideNavigation>
    );
  }
}

registerElement("ds-side-navigation", DsSideNavigationElement);
