import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders SkyPulse brand navigation", () => {
  render(<App />);
  const brandElements = screen.getAllByText(/SkyPulse/i);
  expect(brandElements.length).toBeGreaterThan(0);
});
