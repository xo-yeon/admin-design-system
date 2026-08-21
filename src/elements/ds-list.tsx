import { List } from "../react/List";
import listStyles from "../styles/components/list.css?inline";
import { dispatchDsEvent } from "./events";
import { ReactCustomElement, registerElement } from "./ReactCustomElement";

export class DsListElement extends ReactCustomElement {
  static observedAttributes = ["selectable"];
  private observer: MutationObserver | null = null;
  private readonly onHostClick = (event: MouseEvent) => {
    if (!this.hasAttribute("selectable")) return;
    const item = event.composedPath().find(
      (target): target is HTMLLIElement => target instanceof HTMLLIElement && target.parentElement === this,
    );
    if (!item) return;
    const items = Array.from(this.querySelectorAll(":scope > li"));
    dispatchDsEvent(this, "ds-select", {
      value: item.dataset.value ?? String(items.indexOf(item)),
      label: item.textContent?.trim() ?? "",
      index: items.indexOf(item),
    });
  };
  private readonly onHostKeyDown = (event: KeyboardEvent) => {
    if (!["Enter", " "].includes(event.key)) return;
    const item = event.composedPath().find(
      (target): target is HTMLLIElement => target instanceof HTMLLIElement && target.parentElement === this,
    );
    if (!item) return;
    event.preventDefault();
    item.click();
  };
  private readonly syncItemTabStops = () => {
    const selectable = this.hasAttribute("selectable");
    this.querySelectorAll(":scope > li").forEach((item) => {
      if (selectable && !item.hasAttribute("tabindex")) item.setAttribute("tabindex", "0");
      if (!selectable && item.getAttribute("tabindex") === "0") item.removeAttribute("tabindex");
    });
  };

  protected get componentStyles() { return listStyles; }
  connectedCallback() {
    super.connectedCallback();
    this.addEventListener("click", this.onHostClick);
    this.addEventListener("keydown", this.onHostKeyDown);
    this.observer = new MutationObserver(this.syncItemTabStops);
    this.observer.observe(this, { childList: true });
    this.syncItemTabStops();
  }
  disconnectedCallback() {
    this.removeEventListener("click", this.onHostClick);
    this.removeEventListener("keydown", this.onHostKeyDown);
    this.observer?.disconnect();
    this.observer = null;
    super.disconnectedCallback();
  }
  attributeChangedCallback() {
    super.attributeChangedCallback();
    this.syncItemTabStops();
  }
  protected renderReact() {
    return <List part="list" selectable={this.hasAttribute("selectable")}><slot /></List>;
  }
}

registerElement("ds-list", DsListElement);
