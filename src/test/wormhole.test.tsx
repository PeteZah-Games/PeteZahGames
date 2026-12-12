import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import Sidebar from "@/components/BrowserSidebar";
import WormholePage from "@/components/WormholePage";

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

it.each([true, false])("opens the Wormhole beta from the sidebar (collapsed=%s)", async (collapsed) => {
  const onNavigate = vi.fn();
  render(
    <Sidebar
      collapsed={collapsed} spaces={[]} activeSpaceId="main" activeTabId="1"
      pinnedTabs={[]} unpinnedTabs={[]} onNavigate={onNavigate}
      onSpaceSwitch={vi.fn()} onTabSelect={vi.fn()} onTabClose={vi.fn()}
      onTabPin={vi.fn()} onTabSplit={vi.fn()} onAddTab={vi.fn()}
      onToggleCollapse={vi.fn()} onAccountClick={vi.fn()}
    />,
  );
  const button = await screen.findByRole("button", { name: "Wormhole proxy (Beta)" });
  expect(button).toHaveTextContent("Beta");
  fireEvent.click(button);
  expect(onNavigate).toHaveBeenCalledWith("petezah://wormhole");
});

it("links to Wormhole for proxy owners and offers the demo when unconfigured", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json({ error: "not_configured" }, { status: 503 })));
  render(<WormholePage />);
  expect(screen.getByRole("link", { name: /add wormhole to your site/i }))
    .toHaveAttribute("href", "https://wormhole.internetbowser.com/");
  expect(await screen.findByRole("link", { name: /demo/i }))
    .toHaveAttribute("href", "https://wormhole.internetbowser.com/demo");
  expect(screen.queryByTitle("Wormhole browser")).toBeNull();
});

it("retries and replaces the embedded browser on a new session", async () => {
  const first = "https://frames.example/frame/?token=first&enc=1";
  const second = "https://frames.example/frame/?token=second";
  const request = vi.fn()
    .mockRejectedValueOnce(new Error("offline"))
    .mockResolvedValueOnce(Response.json({ iframeUrl: first, expiresIn: 3600 }))
    .mockResolvedValueOnce(Response.json({ iframeUrl: second, expiresIn: 3600 }));
  vi.stubGlobal("fetch", request);
  render(<WormholePage />);
  fireEvent.click(await screen.findByText("Try again"));
  expect(await screen.findByTitle("Wormhole browser")).toHaveAttribute("src", first);
  fireEvent.click(screen.getByText("New session"));
  expect(await screen.findByTitle("Wormhole browser")).toHaveAttribute("src", second);
  expect(request).toHaveBeenCalledWith("/api/wormhole/session", expect.objectContaining({ method: "POST" }));
});

it("retires an expired frame and waits for the visitor to restart", async () => {
  vi.useFakeTimers();
  const request = vi.fn().mockResolvedValue(Response.json({
    iframeUrl: "https://frames.example/frame/?token=test", expiresIn: 3600,
  }));
  vi.stubGlobal("fetch", request);
  await act(async () => { render(<WormholePage />); });
  expect(screen.getByTitle("Wormhole browser")).toBeInTheDocument();
  act(() => { vi.advanceTimersByTime(3_600_000); });
  expect(screen.queryByTitle("Wormhole browser")).toBeNull();
  expect(screen.getByText("Start a new session")).toBeInTheDocument();
  expect(request).toHaveBeenCalledTimes(1);
});

it("preserves the issued URL and sandboxes a same-origin path rewrite", async () => {
  const iframeUrl = window.location.origin + "/portal/frame/?token=test&enc=1";
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json({ iframeUrl, expiresIn: 3600 })));
  render(<WormholePage />);
  const frame = await screen.findByTitle("Wormhole browser");
  expect(frame).toHaveAttribute("src", iframeUrl);
  expect(frame).toHaveAttribute("sandbox", "allow-scripts allow-forms");
});
