import { describe, expect, it } from "vitest";
import { getTerms } from "./agreementTerms";
import { buildWorkOrder, workOrderHtml, workOrderText } from "./workOrder";

describe("buildWorkOrder", () => {
  it("prices a private chef dinner by head count", () => {
    const two = buildWorkOrder({ service: "private_chef", guest_count: 2, client_name: "Alex Rivera" });
    const four = buildWorkOrder({ service: "private_chef", guest_count: 4 });
    const eight = buildWorkOrder({ service: "private_chef", guest_count: 8 });
    const one = buildWorkOrder({ service: "private_chef", guest_count: 1 });
    expect(two.subtotalUsd).toBe(400);
    expect(two.depositUsd).toBe(200);
    expect(four.subtotalUsd).toBe(700);
    expect(eight.subtotalUsd).toBe(1200);
    expect(one.billedGuests).toBe(2);
    expect(one.subtotalUsd).toBe(400);
  });

  it("prices catering from the menu and the 15-guest minimum", () => {
    const plated = buildWorkOrder({ service: "catering", menu_style: "plated", guest_count: 20 });
    const small = buildWorkOrder({ service: "catering", menu_style: "grazing", guest_count: 10 });
    expect(plated.subtotalUsd).toBe(2700);
    expect(plated.depositUsd).toBe(1350);
    expect(small.billedGuests).toBe(15);
    expect(small.subtotalUsd).toBe(1050);
    expect(buildWorkOrder({ service: "catering", guest_count: 20 })).toBeNull();
  });

  it("keeps a saved total when rates are stored on the agreement", () => {
    const saved = buildWorkOrder({
      service: "private_chef",
      guest_count: 4,
      subtotal_usd: 700,
      deposit_usd: 350,
    });
    expect(saved.subtotalUsd).toBe(700);
    expect(saved.balanceUsd).toBe(350);
  });

  it("writes a summary the email can send", () => {
    const order = buildWorkOrder({
      service: "private_chef",
      guest_count: 4,
      client_name: "Alex Rivera",
      email: "alex@example.com",
    });
    const text = workOrderText(order);
    expect(text).toContain("Alex Rivera");
    expect(text).toContain("4 guests × $175");
    expect(text).toContain("Deposit due: $350");
  });

  it("writes a special appearance without a price", () => {
    const order = buildWorkOrder({ service: "special_appearance", guest_count: 40, client_name: "Alex Rivera" });
    const text = workOrderText(order);
    const terms = getTerms("special_appearance");
    const agreement = [terms.intro, ...terms.sections.map((section) => section.body)].join(" ");
    expect(order.unpriced).toBe(true);
    expect(text).toContain("Expected audience: 40");
    expect(text).not.toMatch(/\$\d/);
    expect(workOrderHtml(order)).not.toMatch(/\$\d/);
    expect(agreement).not.toMatch(/\$\d/);
    expect(agreement).toMatch(/California/);
  });
});
