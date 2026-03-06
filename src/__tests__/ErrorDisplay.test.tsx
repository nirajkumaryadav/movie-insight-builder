import React from "react";
import { render, screen } from "@testing-library/react";
import ErrorDisplay from "@/components/ErrorDisplay";

// Mock framer-motion
jest.mock("framer-motion", () => ({
  motion: {
    div: ({ children, ...props }: React.PropsWithChildren<object>) => (
      <div {...props}>{children}</div>
    ),
    button: ({ children, ...props }: React.PropsWithChildren<object>) => (
      <button {...props}>{children}</button>
    ),
  },
}));

describe("ErrorDisplay Component", () => {
  it("renders error message", () => {
    render(<ErrorDisplay message="Test error message" />);

    expect(screen.getByText(/something went wrong/i)).toBeInTheDocument();
    expect(screen.getByText("Test error message")).toBeInTheDocument();
  });

  it("renders retry button when onRetry is provided", () => {
    const mockRetry = jest.fn();
    render(<ErrorDisplay message="Test error" onRetry={mockRetry} />);

    expect(
      screen.getByRole("button", { name: /try again/i }),
    ).toBeInTheDocument();
  });

  it("does not render retry button when onRetry is not provided", () => {
    render(<ErrorDisplay message="Test error" />);

    expect(
      screen.queryByRole("button", { name: /try again/i }),
    ).not.toBeInTheDocument();
  });

  it("calls onRetry when retry button is clicked", () => {
    const mockRetry = jest.fn();
    render(<ErrorDisplay message="Test error" onRetry={mockRetry} />);

    const retryButton = screen.getByRole("button", { name: /try again/i });
    retryButton.click();

    expect(mockRetry).toHaveBeenCalledTimes(1);
  });
});
