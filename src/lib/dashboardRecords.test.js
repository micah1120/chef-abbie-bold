import { describe, expect, it } from "vitest";
import { dashboardTitle } from "@/pages/Dashboard";
import { prepareRecord, signedAgreementFor } from "./dashboardRecords";

describe("dashboardTitle", () => {
  it("names the open dashboard tab", () => {
    expect(dashboardTitle("/dashboard")).toBe("Overview");
    expect(dashboardTitle("/dashboard/appearances")).toBe("Appearances");
    expect(dashboardTitle("/dashboard/private-chef")).toBe("Private Chef");
    expect(dashboardTitle("/dashboard/catering")).toBe("Catering");
    expect(dashboardTitle("/dashboard/subscribers")).toBe("Subscribers");
    expect(dashboardTitle("/dashboard/contacts")).toBe("Contact");
    expect(dashboardTitle("/dashboard/agreements")).toBe("Agreements");
    expect(dashboardTitle("/dashboard/agreements/abc-123")).toBe("Agreements");
  });
});

describe("prepareRecord", () => {
  it("splits a booking name and normalizes the time", () => {
    const result = prepareRecord("booking_requests", {
      name: "Alex Rivera",
      email: "alex@example.com",
      event_time: "18:30",
      status: "confirmed",
    });
    expect(result.values).toMatchObject({
      first_name: "Alex",
      last_name: "Rivera",
      event_time: "18:30:00",
      status: "confirmed",
    });
  });

  it("rejects a contact note without a message", () => {
    expect(prepareRecord("contact_submissions", { name: "Alex", email: "alex@example.com" }).error).toMatch(/message/i);
  });

  it("marks a booking signed from the linked agreement", () => {
    const booking = { id: "booking-1", email: "Alex@example.com" };
    const agreements = [
      { id: "older", signer_email: "alex@example.com", booking_request_id: null },
      { id: "linked", signer_email: "other@example.com", booking_request_id: "booking-1" },
    ];
    expect(signedAgreementFor(booking, agreements).id).toBe("linked");
    expect(signedAgreementFor({ id: "booking-2", email: "alex@example.com" }, agreements).id).toBe("older");
    expect(signedAgreementFor({ id: "booking-3", email: "new@example.com" }, agreements)).toBeNull();
  });

  it("keeps agreement money as whole dollars", () => {
    const result = prepareRecord("signed_agreements", {
      signer_name: "Alex Rivera",
      signer_email: "alex@example.com",
      service_subtotal_usd: "700",
      deposit_usd: "350",
    });
    expect(result.values.service_subtotal_usd).toBe(700);
    expect(result.values.deposit_usd).toBe(350);
    expect(result.values.deposit_status).toBe("awaiting_terminal");
  });
});
