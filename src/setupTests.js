// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';

// Browser APIs the app uses that jsdom doesn't implement.
window.matchMedia = () => ({
  matches: false,
  addEventListener() {},
  removeEventListener() {},
});

window.IntersectionObserver = class {
  observe() {}
  disconnect() {}
};
