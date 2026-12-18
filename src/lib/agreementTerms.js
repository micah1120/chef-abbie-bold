const SCOPE = {
  private_chef: {
    title: "Private Chef",
    scope: "Chef will plan a custom multi-course menu, shop for ingredients, prepare and serve the meal in Client's kitchen, and clean the kitchen and cooking areas before departure.",
    fees: "These are the standard Bay Area rates for an in-home dinner, and they include the agreed menu, groceries for that menu, cooking, service, and kitchen cleanup. Alcohol, extra servers, and rentals are not included. The fee is charged on the confirmed guest count: $200 per guest for 2 guests, $175 per guest for 3 to 6 guests, and $150 per guest for 7 to 12 guests. Premium ingredients such as lobster, caviar, or truffles are added on the invoice. A deposit of 50% of the estimated total reserves the date. The balance is due 7 days before the dinner.",
  },
  catering: {
    title: "Catering",
    scope: "Chef will prepare and deliver the agreed catering menu for the event, including setup and breakdown of food stations. Staffing and rental coordination are included only when listed in the final invoice.",
    fees: "These are the standard Bay Area rates for gatherings of 15 to 75 guests, and they include the agreed menu and Chef's service. The fee is charged per guest on the confirmed head count, with a 15-guest minimum: $70 per guest for passed canapés and grazing, $100 per guest for a family-style or buffet supper, and $135 per guest for a plated supper. Alcohol, china, linens, and extra servers are billed only when listed on the invoice. An extra server is $45 per hour. A deposit of 50% of the estimated food total reserves the date. The balance is due 10 days before the event, based on the final guest count.",
  },
  cooking_lesson: {
    title: "Cooking Lesson",
    scope: "Chef will lead a hands-on cooking lesson at the agreed location, provide ingredients and recipes for the planned dishes, and clean up the work area afterwards.",
    fees: "A hands-on lesson is $150 per guest, with a two-guest minimum. That rate includes the lesson, recipes, and ingredients for the planned dishes. A deposit of 50% reserves the date, and the balance is due on the day of the lesson.",
  },
  meal_planning: {
    title: "Weekly Meals",
    scope: "Chef will plan personalized weekly menus, shop for ingredients, and prepare labeled meals with reheating notes for the agreed number of days each week.",
    fees: "Weekly meals are $22 per portion for the agreed menu, which includes groceries and reheating notes. A separate cook visit, when scheduled on its own, is $125. The first week's portions are paid in advance to start service, and later weeks are billed before the cook day.",
  },
  special_appearance: {
    title: "Special Appearance",
    intro: 'This Service Agreement ("Agreement") is entered into between Chef Abigail Serbins ("Chef") and the client named below ("Client") for a special appearance in the State of California. This page does not set a price.',
    sections: [
      { heading: "1. The Appearance", body: "Chef will appear at the event named in the work order. The appearance may be a cooking demonstration, a tasting, a talk, a guest-chef turn, or a similar public or private engagement. Client and Chef will confirm the format, city, date, start time, and length in writing before the date. Chef provides the culinary presentation. Client provides the venue, the guests, and any stage, power, water, or demo setup described in the notes." },
      { heading: "2. Fee", body: "No fee is stated in this Agreement. The appearance fee, travel outside the San Francisco Bay Area, and the payment schedule are confirmed in a separate written quote before the date is reserved. Nothing on this page charges a card or sets a deposit." },
      { heading: "3. Audience", body: "Client will share the expected audience or party size for planning. That count does not set the fee. Private guest lists, household details, and other non-public information about the event stay confidential, and neither party will publish them without written consent." },
      { heading: "4. Date Changes", body: "Either party may ask to move the date in writing. Chef will make a reasonable effort to offer another date. If the venue cannot host the appearance, or if events beyond either party's control make it impossible, the appearance is rescheduled rather than treated as complete." },
      { heading: "5. Cancellation", body: "Client may cancel in writing. Any cancellation amount is only an amount stated later in the written quote. This Agreement alone does not create a cancellation charge." },
      { heading: "6. Venue", body: "Client will provide a safe working space at the California venue, with access at the agreed time. Chef is not responsible for faults in equipment that was already on site." },
      { heading: "7. Name and Likeness", body: "Client may credit Chef Abigail Serbins for this appearance. Client will not use Chef's name, image, or television appearances to advertise any other product, place, or event without written consent. Chef may photograph the food, not the guests, for a portfolio unless Client requests otherwise in writing." },
      { heading: "8. Food and Samples", body: "Chef follows professional food-safety practices during the appearance. Client will disclose allergies that Chef should plan around. Once food has been served or offered for tasting, Client is responsible for its handling." },
      { heading: "9. California Law", body: "This Agreement is governed by the laws of the State of California. Chef's liability is limited to fees actually paid for this appearance. Neither party is liable for delays caused by events beyond their reasonable control." },
      { heading: "10. Acceptance", body: "By signing below, Client confirms they have read, understood, and agree to this Agreement. The signature drawn on this page is Client's electronic signature. The fee is not part of this signature and will be confirmed separately." },
    ],
  },
};

export const SERVICE_KEYS = Object.keys(SCOPE);

export function getTerms(service) {
  const s = SCOPE[service];
  if (!s) return null;
  if (s.sections) {
    return {
      title: `${s.title} Service Agreement`,
      serviceTitle: s.title,
      intro: s.intro,
      sections: s.sections,
    };
  }
  return {
    title: `${s.title} Service Agreement`,
    serviceTitle: s.title,
    intro: `This Service Agreement ("Agreement") is entered into between Chef Abigail Serbins ("Chef") and the client named below ("Client") for ${s.title.toLowerCase()} services.`,
    sections: [
      { heading: "1. Scope of Services", body: s.scope },
      { heading: "2. Menu & Dietary Needs", body: "Chef and Client will agree on the final menu at least 7 days before the event. Client is responsible for disclosing all allergies and dietary restrictions of guests. Chef will take reasonable care but cannot guarantee an allergen-free environment." },
      { heading: "3. Fees, Deposit & Payment", body: s.fees },
      { heading: "4. Guest Count & Changes", body: "Client will confirm the final guest count at least 7 days before the event. The per-guest rate for that head count is what the invoice uses. Increases after that time are subject to Chef's availability and are billed at the same per-guest rate. A lower turnout does not reduce the fee once the count is confirmed." },
      { heading: "5. Cancellation & Rescheduling", body: "Client may cancel or reschedule with written notice. Cancellations made less than 14 days before the event forfeit the deposit. Cancellations less than 72 hours before the event are charged the full fee plus any purchased groceries." },
      { heading: "6. Kitchen & Venue", body: "Client will provide access to a clean, working kitchen or venue with running water, electricity and adequate space. Chef is not responsible for damage caused by pre-existing equipment faults." },
      { heading: "7. Food Safety & Leftovers", body: "Chef follows professional food safety practices. Once food has been served, Client is responsible for its storage and handling, including any leftovers." },
      { heading: "8. Photography", body: "Chef may photograph the food (not guests) for portfolio use unless Client requests otherwise in writing." },
      { heading: "9. Liability", body: "Chef's total liability under this Agreement is limited to the fees paid by Client. Neither party is liable for delays or cancellations caused by events beyond their reasonable control." },
      { heading: "10. Acceptance", body: "By signing below, Client confirms they have read, understood and agree to the terms of this Agreement. The signature drawn on this page is Client's electronic signature." },
    ],
  };
}
