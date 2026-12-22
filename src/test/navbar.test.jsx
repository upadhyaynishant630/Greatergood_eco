import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Navbar } from "@/components/common/Navbar";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ to, children, ...props }) => (
    <a href={to} {...props}>
      {children}
    </a>
  ),
  useRouterState: ({ select }) => select({ location: { pathname: "/" } }),
}));

describe("mobile navigation drawer", () => {
  it("renders its links in a viewport-level drawer", () => {
    render(<Navbar />);

    const trigger = screen.getByRole("button", { name: "Open navigation menu" });
    fireEvent.click(trigger);

    const drawer = screen.getByRole("complementary", {
      name: "Mobile Navigation",
    });

    expect(drawer.parentElement).toBe(document.body);
    expect(within(drawer).getByRole("link", { name: "Shop Collection" })).toBeVisible();
    expect(trigger).toHaveAttribute("aria-expanded", "true");
  });

  it("cycles the brand subtitle every four seconds", () => {
    vi.useFakeTimers();
    const { unmount } = render(<Navbar />);

    try {
      expect(screen.getByText("Made with Purpose")).toBeVisible();

      act(() => vi.advanceTimersByTime(4000));
      expect(screen.getByText("Thoughtfully Made")).toBeVisible();

      act(() => vi.advanceTimersByTime(4000));
      expect(screen.getByText("Mindfully Crafted")).toBeVisible();
    } finally {
      unmount();
      vi.useRealTimers();
    }
  });
});
