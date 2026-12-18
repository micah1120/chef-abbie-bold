export async function postForm(path, body) {
  const response = await fetch(path, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(body),
  });
  const type = response.headers.get("content-type") || "";
  const data = type.includes("application/json") ? await response.json().catch(() => null) : null;
  if (!response.ok || !data?.ok) {
    const error = new Error(data?.error || "This did not reach the database. Nothing was saved.");
    error.status = response.status;
    throw error;
  }
  return data;
}

export function formErrorMessage(error, fallback) {
  if (error?.status === 503) return "Supabase is not connected yet, so this could not be saved.";
  return fallback;
}
