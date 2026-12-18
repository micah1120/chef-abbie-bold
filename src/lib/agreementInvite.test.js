import { describe, expect, it } from "vitest";
import { agreementInvite, agreementLink, inquiryForm, packInquiryNotes, unpackInquiryNotes } from "./agreementInvite";

describe("agreementInvite", () => {
  it("builds a sign link to the saved inquiry", () => {
    const link = agreementLink({
      id: "11111111-1111-4111-8111-111111111111",
      service: "private_chef",
      name: "Alex Rivera",
      email: "alex@example.com",
      eventDate: "2026-12-20",
    });
    expect(link).toBe("https://chefabbie.com/service-agreement?booking=11111111-1111-4111-8111-111111111111");
  });

  it("emails a sign link and leaves the agreement on the page", () => {
    const message = agreementInvite({
      service: "private_chef",
      name: "Alex Rivera",
      email: "alex@example.com",
    });
    expect(message.subject).toMatch(/service agreement/i);
    expect(message.text).toContain(message.link);
    expect(message.text).not.toContain("$200");
    expect(message.html).toContain("Review and sign the agreement");
  });

  it("keeps the city beside the client's note", () => {
    const packed = packInquiryNotes("Oakland", "No shellfish");
    expect(unpackInquiryNotes(packed)).toEqual({ location: "Oakland", notes: "No shellfish" });
    expect(unpackInquiryNotes("awesome!")).toEqual({ location: "", notes: "awesome!" });
  });

  it("maps a saved inquiry onto the agreement form", () => {
    const form = inquiryForm({
      id: "11111111-1111-4111-8111-111111111111",
      service: "private_chef",
      name: "Alex Rivera",
      email: "alex@example.com",
      phone: "5105550100",
      event_date: "2026-12-20",
      event_time: "18:30:00",
      guest_count: 4,
      location: "Oakland",
      notes: "No shellfish",
    });
    expect(form).toMatchObject({
      service: "private_chef",
      client_name: "Alex Rivera",
      email: "alex@example.com",
      event_date: "2026-12-20",
      event_time: "18:30",
      guest_count: "4",
      location: "Oakland",
      notes: "No shellfish",
      booking_id: "11111111-1111-4111-8111-111111111111",
    });
  });
});
