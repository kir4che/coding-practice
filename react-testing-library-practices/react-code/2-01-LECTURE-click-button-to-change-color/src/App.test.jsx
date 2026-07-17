import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

// 功能測試：模擬完整使用者流程，比下面的測試個別狀態更有維護價值。
test("button click flow", () => {
  render(<App />);

  // find an element with a role of button and text matching /blue/i
  const buttonElement = screen.getByRole("button", {
    name: /blue/i,
  });

  // expect the class to be red
  expect(buttonElement).toHaveClass("red");

  // click button
  fireEvent.click(buttonElement);

  // expect the class to be blue
  expect(buttonElement).toHaveClass("blue");

  // expect the button text to match /red/i
  expect(buttonElement).toHaveTextContent(/red/i);
});

test("button has red background initially", () => {
  render(<App />);
  // const { container } = render(<App />);
  // logRoles(container);

  const buttonElement = screen.getByRole("button", {
    name: /blue/i,
  });

  expect(buttonElement).toHaveClass("red");
});

test("button has 'Change to Blue' text initially", () => {
  render(<App />);

  const buttonElement = screen.getByRole("button", {
    name: /blue/i,
  });

  expect(buttonElement).toHaveTextContent(/Change to Blue/i);
});

test("button turns blue background after click", () => {
  render(<App />);

  const buttonElement = screen.getByRole("button", {
    name: /blue/i,
  });

  fireEvent.click(buttonElement);

  expect(buttonElement).toHaveClass("blue");
});

test("button shows 'Change to Red' text after click", () => {
  render(<App />);

  const buttonElement = screen.getByRole("button", {
    name: /blue/i,
  });

  fireEvent.click(buttonElement);

  expect(buttonElement).toHaveTextContent(/Change to Red/i);
});
