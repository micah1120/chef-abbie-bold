const SCOPE = {
  private_chef: {
    title: "Private Chef",
    scope: "Chef will plan a custom multi-course menu, shop for ingredients, prepare and serve the meal in Client's kitchen, and clean the kitchen and cooking areas before departure.",
  },
  catering: {
    title: "Catering",
    scope: "Chef will prepare and deliver the agreed catering menu for the event, including setup and breakdown of food stations. Staffing and rental coordination are included only when listed in the final invoice.",
  },
  cooking_lesson: {
    title: "Cooking Lesson",
    scope: "Chef will lead a hands-on cooking lesson at the agreed location, provide ingredients and recipes for the planned dishes, and clean up the work area afterwards.",
  },
  meal_planning: {
    title: "Weekly Meals",
    scope: "Chef will plan personalized weekly menus, shop for ingredients, and prepare labeled meals with reheating notes for the agreed number of days each week.",
  },
};

export const SERVICE_KEYS = Object.keys(SCOPE);

export function getTerms(service) {
  const s = SCOPE[service];
  if (!s) return null;
  return {
    title: `${s.title} Service Agreement`,
    serviceTitle: s.title,
    intro: `This Service Agreement ("Agreement") is entered into between Chef Abigail Serbins ("Chef") and the client named below ("Client") for ${s.title.toLowerCase()} services.`,
    sections: [
      { heading: "1. Scope of Services", body: s.scope },
      { heading: "2. Menu & Dietary Needs", body: "Chef and Client will agree on the final menu at least 7 days before the event. Client is responsible for disclosing all allergies and dietary restrictions of guests. Chef will take reasonable care but cannot guarantee an allergen-free environment." },
      { heading: "3. Fees, Deposit & Payment", body: "Fees are stated in Chef's invoice. A deposit is required to reserve the date, and the remaining balance is due on or before the event date. Grocery costs and any additional requested services are billed as listed in the invoice." },
      { heading: "4. Guest Count & Changes", body: "Client will confirm the final guest count at least 7 days before the event. Increases after that time are subject to Chef's availability and may incur additional fees." },
      { heading: "5. Cancellation & Rescheduling", body: "Client may cancel or reschedule with written notice. Cancellations made less than 14 days before the event forfeit the deposit. Cancellations less than 72 hours before the event are charged the full fee plus any purchased groceries." },
      { heading: "6. Kitchen & Venue", body: "Client will provide access to a clean, working kitchen or venue with running water, electricity and adequate space. Chef is not responsible for damage caused by pre-existing equipment faults." },
      { heading: "7. Food Safety & Leftovers", body: "Chef follows professional food safety practices. Once food has been served, Client is responsible for its storage and handling, including any leftovers." },
      { heading: "8. Photography", body: "Chef may photograph the food (not guests) for portfolio use unless Client requests otherwise in writing." },
      { heading: "9. Liability", body: "Chef's total liability under this Agreement is limited to the fees paid by Client. Neither party is liable for delays or cancellations caused by events beyond their reasonable control." },
      { heading: "10. Acceptance", body: "By signing below, Client confirms they have read, understood and agree to the terms of this Agreement. A typed name serves as Client's electronic signature." },
    ],
  };
}
