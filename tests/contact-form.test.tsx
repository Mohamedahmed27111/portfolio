import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import ContactForm from "@/components/ContactForm";

const field = (label: string) => screen.getByLabelText(label) as HTMLInputElement;

function fillIn() {
  fireEvent.change(field("Name"), { target: { value: "Sara" } });
  fireEvent.change(field("Email"), { target: { value: "sara@example.com" } });
  fireEvent.change(field("Message"), { target: { value: "Hello, I have a role for you." } });
}

const submit = () => fireEvent.submit(field("Name").closest("form")!);

const reply = (status: number, body: object) =>
  vi.fn().mockResolvedValue(new Response(JSON.stringify(body), { status }));

describe("ContactForm", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("shows what is missing and sends nothing", () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal("fetch", fetchSpy);
    render(<ContactForm />);

    submit();

    expect(screen.getByText("Enter your name.")).toBeTruthy();
    expect(screen.getByText("Enter your email address.")).toBeTruthy();
    expect(screen.getByText("Write a message.")).toBeTruthy();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("clears the fields after the message is sent", async () => {
    vi.stubGlobal("fetch", reply(200, { ok: true }));
    render(<ContactForm />);

    fillIn();
    submit();

    await waitFor(() => expect(screen.getByText(/has been sent/)).toBeTruthy());
    expect(field("Message").value).toBe("");
  });

  it("keeps what was typed when it falls back to the mail app", async () => {
    vi.stubGlobal("fetch", reply(503, { fallback: true }));
    render(<ContactForm />);

    fillIn();
    submit();

    await waitFor(() => expect(screen.getByText(/Your email app should open/)).toBeTruthy());
    expect(field("Message").value).toBe("Hello, I have a role for you.");
  });
});
