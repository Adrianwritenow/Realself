import "@testing-library/jest-dom/vitest";

// Mock HTMLDialogElement methods since jsdom doesn't support them
HTMLDialogElement.prototype.showModal = function () {
  this.setAttribute("open", "");
};

HTMLDialogElement.prototype.close = function () {
  this.removeAttribute("open");
};
