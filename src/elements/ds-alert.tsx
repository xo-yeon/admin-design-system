import { Alert, type AlertVariant } from "../react/Alert";
import alertStyles from "../styles/components/alert.css?inline";
import { dispatchDsEvent } from "./events";
import { ReactCustomElement, registerElement } from "./ReactCustomElement";

export class DsAlertElement extends ReactCustomElement {
  static observedAttributes = ["variant", "heading", "dismissible"];
  protected get componentStyles() { return alertStyles; }
  protected renderReact() {
    return (
      <Alert
        part="alert"
        variant={(this.getAttribute("variant") ?? "info") as AlertVariant}
        heading={this.getAttribute("heading") ?? undefined}
        dismissible={this.hasAttribute("dismissible")}
        onDismiss={() => {
          this.hidden = true;
          dispatchDsEvent(this, "ds-close", { reason: "dismiss" });
        }}
      >
        <slot />
      </Alert>
    );
  }
}

registerElement("ds-alert", DsAlertElement);
