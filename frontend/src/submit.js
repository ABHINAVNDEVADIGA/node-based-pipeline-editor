// helper to submit pipeline to backend
export async function runPipeline(nodes, edges) {
  const url = "http://localhost:8000/pipelines/parse";
  const payload = { nodes, edges };
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error("runPipeline failed", err);
    throw err;
  }
}
