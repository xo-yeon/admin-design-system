import { DropBox } from "../react/DropBox";
import dropBoxStyles from "../styles/components/drop-box.css?inline";
import { dispatchDsEvent } from "./events";
import { ReactCustomElement, registerElement } from "./ReactCustomElement";

export class DsDropBoxElement extends ReactCustomElement {
  static formAssociated = true;
  static observedAttributes = ["label", "hint", "name", "accept", "multiple", "disabled", "required"];
  private internals = this.attachInternals?.() ?? null;
  private selectedFiles: File[] = [];

  protected get componentStyles() { return dropBoxStyles; }
  get files() { return [...this.selectedFiles]; }

  protected renderReact() {
    return (
      <DropBox
        part="drop-box"
        label={this.getAttribute("label") ?? undefined}
        hint={this.getAttribute("hint") ?? undefined}
        name={this.getAttribute("name") ?? undefined}
        accept={this.getAttribute("accept") ?? undefined}
        multiple={this.hasAttribute("multiple")}
        disabled={this.hasAttribute("disabled")}
        required={this.hasAttribute("required")}
        onFilesChange={(files) => {
          this.selectedFiles = files;
          const name = this.getAttribute("name") ?? "files";
          if (this.hasAttribute("multiple")) {
            const formData = new FormData();
            for (const file of files) formData.append(name, file);
            this.internals?.setFormValue?.(formData);
          } else {
            this.internals?.setFormValue?.(files[0] ?? null);
          }
          dispatchDsEvent(this, "ds-change", {
            files: [...files],
            names: files.map((file) => file.name),
            name,
          });
        }}
      />
    );
  }
}

registerElement("ds-drop-box", DsDropBoxElement);
