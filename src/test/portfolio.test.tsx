import { fireEvent, render, screen, within } from "@testing-library/react";
import Index from "@/pages/Index";

describe("portfolio homepage", () => {
  it("keeps all section links pointed at real, uniquely identified sections", () => {
    const { container } = render(<Index />);
    const links = screen.getByRole("navigation", { name: "Main navigation" }).querySelectorAll<HTMLAnchorElement>("a[href^='#']");
    const fragments = new Set(Array.from(links, (link) => link.hash));

    expect([...fragments]).toEqual([
      "#top", "#about", "#skills", "#internships", "#education", "#projects", "#publications", "#contact",
    ]);
    for (const fragment of fragments) {
      expect(container.querySelectorAll(fragment)).toHaveLength(1);
    }
  });

  it("expands the mobile navigation and returns focus to its toggle on Escape", () => {
    render(<Index />);
    const toggle = screen.getByRole("button", { name: "Open navigation" });
    const menu = document.getElementById(toggle.getAttribute("aria-controls") ?? "");
    expect(menu).toHaveAttribute("hidden");

    fireEvent.keyDown(toggle, { key: "Enter" });
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(menu).not.toHaveAttribute("hidden");
    const research = within(menu!).getByRole("link", { name: "Research" });
    research.focus();
    fireEvent.keyDown(research, { key: "Escape" });

    expect(toggle).toHaveFocus();
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(menu).toHaveAttribute("hidden");

    fireEvent.keyDown(toggle, { key: " " });
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    fireEvent.keyDown(toggle, { key: " ", repeat: true });
    expect(toggle).toHaveAttribute("aria-expanded", "true");
  });

  it("keeps the approved project cards and omits the private CV download", () => {
    const { container } = render(<Index />);
    const projects = within(container.querySelector("#projects")!);
    expect(projects.getAllByRole("article")).toHaveLength(2);
    expect(projects.getByRole("heading", { name: /USB Activity Monitoring/i })).toBeVisible();
    expect(projects.getByRole("heading", { name: /Log-Based Alerting/i })).toBeVisible();
    expect(container.querySelector("a[download], a[href$='cv.pdf'], a[href^='tel:']")).toBeNull();
  });
});
