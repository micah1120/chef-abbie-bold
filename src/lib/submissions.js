const store = (key, record) => {
  const prev = JSON.parse(window.localStorage.getItem(key) || "[]");
  prev.push(record);
  window.localStorage.setItem(key, JSON.stringify(prev));
  return record;
};

export async function submitEventNotify(email) {
  return store("chef-abbie-event-notify", {
    email,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  });
}

export async function submitInquiry(data) {
  return store("chef-abbie-inquiries", {
    ...data,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    status: "new",
  });
}

export async function submitPayment(data) {
  return store("chef-abbie-payments", {
    ...data,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    status: "pending",
  });
}

export async function createAgreement(data) {
  return store("chef-abbie-agreements", {
    ...data,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  });
}
