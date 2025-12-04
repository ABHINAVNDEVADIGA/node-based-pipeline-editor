export async function runPipeline(nodes, edges) {
  const response = await fetch("http://localhost:8000/pipelines/parse", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nodes, edges }),
  });

  if (!response.ok) {
    throw new Error("Backend request failed");
  }

  return response.json();
}
