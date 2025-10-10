import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import HomePage from "../app/page";

test("Home Page renders welcome message", () => {
  render(<HomePage />);

  expect(screen.getByText("Welcome to the App")).toBeDefined();
  expect(
    screen.getByText("Your application is running successfully!")
  ).toBeDefined();
});
