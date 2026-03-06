import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import SearchInput from "@/components/SearchInput";

// Mock framer-motion to avoid animation issues in tests
jest.mock("framer-motion", () => ({
  motion: {
    div: ({ children, ...props }: React.PropsWithChildren<object>) => (
      <div {...props}>{children}</div>
    ),
    button: ({ children, ...props }: React.PropsWithChildren<object>) => (
      <button {...props}>{children}</button>
    ),
    p: ({ children, ...props }: React.PropsWithChildren<object>) => (
      <p {...props}>{children}</p>
    ),
  },
  AnimatePresence: ({ children }: React.PropsWithChildren<object>) => (
    <>{children}</>
  ),
}));

describe("SearchInput Component", () => {
  const mockOnSearch = jest.fn();

  beforeEach(() => {
    mockOnSearch.mockClear();
  });

  it("renders the search input", () => {
    render(<SearchInput onSearch={mockOnSearch} isLoading={false} />);

    expect(screen.getByPlaceholderText(/enter imdb id/i)).toBeInTheDocument();
  });

  it("displays example movies", () => {
    render(<SearchInput onSearch={mockOnSearch} isLoading={false} />);

    expect(screen.getByText("The Matrix")).toBeInTheDocument();
    expect(screen.getByText("Shawshank Redemption")).toBeInTheDocument();
    expect(screen.getByText("The Dark Knight")).toBeInTheDocument();
    expect(screen.getByText("Inception")).toBeInTheDocument();
  });

  it("shows error for empty input", async () => {
    render(<SearchInput onSearch={mockOnSearch} isLoading={false} />);

    const submitButton = screen.getByRole("button", { name: /analyze/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/please enter an imdb id/i)).toBeInTheDocument();
    });

    expect(mockOnSearch).not.toHaveBeenCalled();
  });

  it("shows error for invalid IMDb ID format", async () => {
    render(<SearchInput onSearch={mockOnSearch} isLoading={false} />);

    const input = screen.getByPlaceholderText(/enter imdb id/i);
    fireEvent.change(input, { target: { value: "invalid123" } });

    const submitButton = screen.getByRole("button", { name: /analyze/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/invalid imdb id format/i)).toBeInTheDocument();
    });

    expect(mockOnSearch).not.toHaveBeenCalled();
  });

  it("calls onSearch with valid IMDb ID", async () => {
    render(<SearchInput onSearch={mockOnSearch} isLoading={false} />);

    const input = screen.getByPlaceholderText(/enter imdb id/i);
    fireEvent.change(input, { target: { value: "tt0133093" } });

    const submitButton = screen.getByRole("button", { name: /analyze/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(mockOnSearch).toHaveBeenCalledWith("tt0133093");
    });
  });

  it("clicking example movie fills input", () => {
    render(<SearchInput onSearch={mockOnSearch} isLoading={false} />);

    const matrixButton = screen.getByText("The Matrix");
    fireEvent.click(matrixButton);

    const input = screen.getByPlaceholderText(
      /enter imdb id/i,
    ) as HTMLInputElement;
    expect(input.value).toBe("tt0133093");
  });

  it("disables input and button when loading", () => {
    render(<SearchInput onSearch={mockOnSearch} isLoading={true} />);

    const input = screen.getByPlaceholderText(/enter imdb id/i);
    // Get all buttons and find the submit button (has "Analyzing" text)
    const submitButton = screen.getByText(/analyzing/i).closest("button");

    expect(input).toBeDisabled();
    expect(submitButton).toBeDisabled();
  });

  it("shows analyzing text when loading", () => {
    render(<SearchInput onSearch={mockOnSearch} isLoading={true} />);

    expect(screen.getByText(/analyzing/i)).toBeInTheDocument();
  });
});
