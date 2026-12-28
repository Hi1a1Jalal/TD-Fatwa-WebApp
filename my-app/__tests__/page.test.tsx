import { render, screen } from "@testing-library/react";
import Page from "../app/page";
import { describe, expect, it, vi } from "vitest";

const mockUseQuery = vi.fn();

vi.mock("@tanstack/react-query", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@tanstack/react-query")>()),
  useQuery: () => mockUseQuery(),
}));

mockUseQuery.mockReturnValue({
  data: [],
  isLoading: false,
  isError: false,
  error: null,
  isSuccess: true,
});
global.fetch = vi.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve(),
  }),
) as unknown as typeof fetch;

describe("render Home Page", () => {
  it("render the static texts", async () => {
    const ui = await Page();
    render(ui);

    const heading = screen.getByText(
      "Find authentic answers quickly by searching our growing collection of Islamic Q&As.",
    );
    const headingTwo = screen.getByText("Have a question?");
    const headingThree = screen.getByText(
      "Join the Masjid Al-Istiqama Telegram channel.",
    );

    expect(heading).toBeInTheDocument();
    expect(headingTwo).toBeInTheDocument();
    expect(headingThree).toBeInTheDocument();
  });
});
