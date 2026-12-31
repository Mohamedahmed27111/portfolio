import { afterEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/contact/route";

const valid = { name: "Sara", email: "sara@example.com", message: "Hello, I have a role for you." };

const send = (body: unknown) =>
  POST(
    new Request("http://localhost/api/contact", {
      method: "POST",
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
  );

describe("POST /api/contact", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("rejects a body that is not JSON", async () => {
    expect((await send("not json")).status).toBe(400);
  });

  it.each([
    ["a missing field", { name: "Sara", email: "sara@example.com" }],
    ["an empty name", { ...valid, name: "   " }],
    ["a bad email", { ...valid, email: "sara@" }],
    ["a short message", { ...valid, message: "Hi" }],
    ["a very long message", { ...valid, message: "a".repeat(2001) }],
  ])("rejects %s", async (_label, body) => {
    expect((await send(body)).status).toBe(400);
  });

  it("quietly ignores bots that fill the hidden field", async () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal("fetch", fetchSpy);

    const response = await send({ ...valid, website: "spam" });

    expect(response.status).toBe(200);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("tells the form to use the mail app when no key is set", async () => {
    vi.stubEnv("RESEND_API_KEY", "");

    const response = await send(valid);

    expect(response.status).toBe(503);
    expect(await response.json()).toEqual({ fallback: true });
  });

  it("sends the message through Resend", async () => {
    vi.stubEnv("RESEND_API_KEY", "test-key");
    const fetchSpy = vi.fn().mockResolvedValue(new Response("{}", { status: 200 }));
    vi.stubGlobal("fetch", fetchSpy);

    const response = await send(valid);

    expect(response.status).toBe(200);
    expect(JSON.parse(fetchSpy.mock.calls[0][1].body).reply_to).toBe("sara@example.com");
  });

  it("reports a failure when Resend rejects the message", async () => {
    vi.stubEnv("RESEND_API_KEY", "test-key");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("{}", { status: 422 })));
    vi.spyOn(console, "error").mockImplementation(() => {});

    expect((await send(valid)).status).toBe(502);
  });
});
