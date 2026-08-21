export function dispatchDsEvent<T>(
  element: HTMLElement,
  name: string,
  detail: T,
) {
  element.dispatchEvent(
    new CustomEvent(name, {
      detail,
      bubbles: true,
      composed: true,
    }),
  );
}
