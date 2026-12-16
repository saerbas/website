import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

import { CopyEmail } from "./CopyEmail";

const email = "test@example.com";

describe("CopyEmail", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("copies the address and confirms it", async () => {
    const user = userEvent.setup();
    const writeText = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue();
    render(<CopyEmail email={email} />);

    await user.click(screen.getByRole("button", { name: "E-Mail kopieren" }));

    expect(writeText).toHaveBeenCalledWith(email);
    expect(screen.getByRole("button", { name: "Kopiert!" })).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(
      `${email} wurde in die Zwischenablage kopiert.`,
    );
  });

  it("returns to the idle label after a moment", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue();
    render(<CopyEmail email={email} />);

    await user.click(screen.getByRole("button", { name: "E-Mail kopieren" }));
    act(() => vi.advanceTimersByTime(2500));

    expect(screen.getByRole("button", { name: "E-Mail kopieren" })).toBeInTheDocument();
  });

  it("asks to copy manually when the clipboard is unavailable", async () => {
    const user = userEvent.setup();
    vi.spyOn(navigator.clipboard, "writeText").mockRejectedValue(new Error("denied"));
    render(<CopyEmail email={email} variant="display" />);

    await user.click(screen.getByRole("button", { name: /E-Mail-Adresse kopieren/ }));

    expect(screen.getByText("Bitte manuell kopieren")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("Kopieren nicht möglich");
  });
});
