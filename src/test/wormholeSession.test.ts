// @vitest-environment node
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { wormholeSessionHandler } from "../../backend/api/wormhole.js";

const upstream = vi.fn();
const frame = {
  iframeUrl: "https://frames.example/frame/?token=test&enc=1",
  expiresIn: 3600,
  expiresAt: "2030-01-01T01:00:00Z",
};

beforeEach(() => {
  vi.stubEnv("WORMHOLE_API_SECRET", "test-key");
  vi.stubEnv("WORMHOLE_API_ORIGIN", "https://api.example/");
  vi.stubGlobal("fetch", upstream.mockReset());
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

async function start(session: { wormholeUserId?: string } = {}) {
  const res = { set: vi.fn(), status: vi.fn().mockReturnThis(), json: vi.fn() };
  await wormholeSessionHandler({ session, is: () => true }, res);
  expect(res.set).toHaveBeenCalledWith("Cache-Control", "no-store");
  return res;
}

it("keeps the visitor ID server-side and reuses it for another session", async () => {
  const session = {};
  upstream.mockResolvedValueOnce(Response.json({ id: "usr_test" }))
    .mockResolvedValueOnce(Response.json({ ...frame, token: "private", userId: "usr_test" }))
    .mockResolvedValueOnce(Response.json(frame));
  const res = await start(session);
  expect(res.json).toHaveBeenCalledWith(frame);
  expect(session).toEqual({ wormholeUserId: "usr_test" });
  await start(session);
  expect(upstream).toHaveBeenCalledTimes(3);
  expect(upstream).toHaveBeenLastCalledWith("https://api.example/v1/sessions", expect.objectContaining({
    body: JSON.stringify({ userId: "usr_test", ttlSeconds: 3600 }),
    headers: expect.objectContaining({ Authorization: "Bearer test-key" }),
  }));
});

it("replaces an unknown visitor once and retries", async () => {
  upstream.mockResolvedValueOnce(new Response(null, { status: 404 }))
    .mockResolvedValueOnce(Response.json({ id: "usr_new" }))
    .mockResolvedValueOnce(Response.json(frame));
  const visitor = { wormholeUserId: "usr_old" };
  const res = await start(visitor);
  expect(visitor.wormholeUserId).toBe("usr_new");
  expect(res.json).toHaveBeenCalledWith(frame);
});

it("does not forward upstream error details or accept unsafe frame URLs", async () => {
  upstream.mockResolvedValueOnce(new Response("private error details", { status: 401 }))
    .mockResolvedValueOnce(Response.json({ ...frame, iframeUrl: "javascript:alert(1)" }));
  for (let i = 0; i < 2; i++) {
    const res = await start({ wormholeUserId: "usr_test" });
    expect(res.status).toHaveBeenCalledWith(502);
    expect(res.json).toHaveBeenCalledWith({ error: "session_unavailable" });
  }
});

it("skips provider requests without a configured key", async () => {
  vi.stubEnv("WORMHOLE_API_SECRET", "");
  const res = await start();
  expect(res.status).toHaveBeenCalledWith(503);
  expect(res.json).toHaveBeenCalledWith({ error: "not_configured" });
  expect(upstream).not.toHaveBeenCalled();
});
