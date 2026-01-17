const API = "https://your-backend.onrender.com";

export async function simplifyNotes(text) {
  const res = await fetch(`${API}/simplify`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text })
  });
  return res.json();
}

export async function generateQuiz(text) {
  const res = await fetch(`${API}/quiz`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text })
  });
  return res.json();
}

export async function explainGap(concept) {
  const res = await fetch(`${API}/gap`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ concept })
  });
  return res.json();
}
