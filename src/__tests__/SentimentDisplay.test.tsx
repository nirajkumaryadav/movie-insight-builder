import React from "react";
import { render, screen } from "@testing-library/react";
import SentimentDisplay from "@/components/SentimentDisplay";
import { SentimentAnalysis } from "@/types";

// Mock framer-motion
jest.mock("framer-motion", () => ({
  motion: {
    div: ({ children, ...props }: React.PropsWithChildren<object>) => (
      <div {...props}>{children}</div>
    ),
    span: ({ children, ...props }: React.PropsWithChildren<object>) => (
      <span {...props}>{children}</span>
    ),
  },
}));

describe("SentimentDisplay Component", () => {
  const baseAnalysis: SentimentAnalysis = {
    summary: "This movie received positive reviews from audiences.",
    sentiment: "positive",
    keyThemes: ["Acting", "Story", "Visuals"],
    confidence: 85,
  };

  it("renders positive sentiment correctly", () => {
    render(<SentimentDisplay analysis={baseAnalysis} />);

    expect(screen.getByText("Positive")).toBeInTheDocument();
    expect(screen.getByText(/audiences love this movie/i)).toBeInTheDocument();
  });

  it("renders mixed sentiment correctly", () => {
    const mixedAnalysis: SentimentAnalysis = {
      ...baseAnalysis,
      sentiment: "mixed",
    };

    render(<SentimentDisplay analysis={mixedAnalysis} />);

    expect(screen.getByText("Mixed")).toBeInTheDocument();
    expect(screen.getByText(/opinions are divided/i)).toBeInTheDocument();
  });

  it("renders negative sentiment correctly", () => {
    const negativeAnalysis: SentimentAnalysis = {
      ...baseAnalysis,
      sentiment: "negative",
    };

    render(<SentimentDisplay analysis={negativeAnalysis} />);

    expect(screen.getByText("Negative")).toBeInTheDocument();
    expect(screen.getByText(/missed the mark/i)).toBeInTheDocument();
  });

  it("displays the summary text", () => {
    render(<SentimentDisplay analysis={baseAnalysis} />);

    expect(screen.getByText(baseAnalysis.summary)).toBeInTheDocument();
  });

  it("displays all key themes", () => {
    render(<SentimentDisplay analysis={baseAnalysis} />);

    baseAnalysis.keyThemes.forEach((theme) => {
      expect(screen.getByText(theme)).toBeInTheDocument();
    });
  });

  it("displays confidence percentage", () => {
    render(<SentimentDisplay analysis={baseAnalysis} />);

    expect(screen.getByText("85%")).toBeInTheDocument();
  });

  it("renders AI Sentiment Analysis header", () => {
    render(<SentimentDisplay analysis={baseAnalysis} />);

    expect(screen.getByText("AI Sentiment Analysis")).toBeInTheDocument();
  });

  it("renders Key Themes section", () => {
    render(<SentimentDisplay analysis={baseAnalysis} />);

    expect(screen.getByText("Key Themes in Reviews")).toBeInTheDocument();
  });
});
