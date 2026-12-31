// some of polyfills.
// Polyfills are loaded only in legacy builds.

import './reportValidity';

if (!('isConnected' in Node.prototype)) {
  Object.defineProperty(Node.prototype, 'isConnected', {
    get(this: Node) {
      return document.documentElement.contains(this);
    },
  });
}
if (!Element.prototype.closest) {
  if (!Element.prototype.matches) {
    Element.prototype.matches = (
      Element.prototype as Element & { msMatchesSelector: Element['matches'] }
    ).msMatchesSelector;
  }
  Element.prototype.closest = function (this: Element, selector: string) {
    let element: Element | null = this;
    while (element) {
      if (element.matches(selector)) return element;
      element = element.parentElement;
    }
    return null;
  } as typeof Element.prototype.closest;
}
