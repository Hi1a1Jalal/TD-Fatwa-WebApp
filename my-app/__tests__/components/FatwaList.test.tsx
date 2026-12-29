import FatwaList from "../../app/components/FatwaList";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

describe("FatwaList tests", () => {
  it("no questions found return 'No questions found for this category'", () => {
    const component = <FatwaList fatwas={[]} />;
    render(component);

    const text = screen.getByText("No questions found for this category");
    expect(text).toBeInTheDocument();
  });
});
