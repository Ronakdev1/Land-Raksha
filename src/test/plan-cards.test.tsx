import { createMemoryHistory, createRootRoute, createRouter, RouterProvider } from "@tanstack/react-router";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PlanCards } from "@/components/home/plan-cards";

function renderPlans() {
  const rootRoute = createRootRoute({ component: PlanCards });
  const router = createRouter({
    routeTree: rootRoute,
    history: createMemoryHistory({ initialEntries: ["/"] }),
  });
  render(<RouterProvider router={router} />);
}

describe("Protection plan billing", () => {
  it("switches all three plans between the approved yearly and monthly prices", async () => {
    renderPlans();

    expect(await screen.findByText("₹8,999")).toBeInTheDocument();
    expect(screen.getByText("₹14,999")).toBeInTheDocument();
    expect(screen.getByText("₹23,999")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Monthly Billing" }));

    expect(screen.getByText("₹999")).toBeInTheDocument();
    expect(screen.getByText("₹1,599")).toBeInTheDocument();
    expect(screen.getByText("₹2,499")).toBeInTheDocument();
    expect(screen.getByText("Billed quarterly at ₹2,997 · Exclusive of GST")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Yearly Billing/ }));

    expect(screen.getByText("₹8,999")).toBeInTheDocument();
    expect(screen.getByText("Save ₹4,189 · Exclusive of GST")).toBeInTheDocument();
  });
});
