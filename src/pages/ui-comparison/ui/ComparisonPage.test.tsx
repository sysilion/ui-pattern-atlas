import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { routes } from "@/app/router/routes";

const failures = vi.hoisted(() => ({ left: 1 }));

vi.mock("@/entities/pattern/catalog/comparisons/comparisonBreakdowns", async (importOriginal) => {
  if (failures.left > 0) {
    failures.left -= 1;
    throw new Error("offline");
  }
  return importOriginal();
});

describe("ComparisonPage", () => {
  it("offers a retry when the comparison breakdown fails to load", async () => {
    const router = createMemoryRouter(routes, { initialEntries: ["/compare/toast-snackbar"] });
    render(<RouterProvider router={router} />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("토스트 · 스낵바");
    expect(screen.getByLabelText("설명을 불러오는 중")).toHaveAttribute("aria-busy", "true");

    expect(await screen.findByRole("alert")).toHaveTextContent("설명을 불러오지 못했어요");
    await userEvent.click(screen.getByRole("button", { name: "다시 시도" }));
    expect(await screen.findByRole("region", { name: "정리" })).toBeInTheDocument();
    expect(screen.queryByRole("alert")).toBeNull();
  });
});
