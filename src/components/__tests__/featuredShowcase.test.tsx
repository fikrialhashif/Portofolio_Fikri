import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { projects } from "@/data/projects";
import { FeaturedShowcase } from "../featured/FeaturedShowcase";
import { screenFor } from "../featured/PhoneScreens";

const project = projects.find((p) => p.featured)!;

describe("FeaturedShowcase", () => {
  it("maps every feature of the featured project to its own phone screen", () => {
    expect(project.highlights!.map(screenFor)).toEqual(["face", "gps", "notif", "offline", "leave"]);
  });

  it("shows the screen of the feature the visitor picks", () => {
    const { container } = render(<FeaturedShowcase project={project} />);
    const phone = () => container.querySelector("[data-screen]")!;
    expect(phone()).toHaveAttribute("data-screen", "face");
    const offline = screen.getByRole("button", { name: /Absen offline/ });
    fireEvent.click(offline);
    expect(offline).toHaveAttribute("aria-pressed", "true");
    expect(phone()).toHaveAttribute("data-screen", "offline");
    expect(within(phone() as HTMLElement).getByText("Antrean Absen")).toBeInTheDocument();
  });

  it("labels the mockup as an illustration and shows the stack with logos", () => {
    render(<FeaturedShowcase project={project} />);
    expect(screen.getByText("ilustrasi")).toBeInTheDocument();
    const stack = screen.getByRole("list", { name: "Tech stack" });
    expect(within(stack).getAllByRole("listitem")).toHaveLength(project.stack.length);
    expect(stack.querySelectorAll("svg")).toHaveLength(project.stack.length);
  });
});
