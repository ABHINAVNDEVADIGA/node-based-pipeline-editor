from fastapi import FastAPI
from pydantic import BaseModel
from typing import List, Dict, Any
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# allow CORS from frontend dev server
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class NodeModel(BaseModel):
    id: str
    type: str = None
    position: Dict[str, float] = None
    data: Dict[str, Any] = None

class EdgeModel(BaseModel):
    id: str = None
    source: str
    target: str
    sourceHandle: str = None
    targetHandle: str = None

class PipelineModel(BaseModel):
    nodes: List[NodeModel]
    edges: List[EdgeModel]

def is_dag(nodes: List[NodeModel], edges: List[EdgeModel]) -> bool:
    # Build adjacency list using node ids
    graph = {n.id: [] for n in nodes}
    for e in edges:
        if e.source in graph:
            graph[e.source].append(e.target)

    # detect cycle via DFS coloring
    WHITE, GRAY, BLACK = 0, 1, 2
    color = {n: WHITE for n in graph}

    def dfs(u):
        color[u] = GRAY
        for v in graph[u]:
            if color[v] == GRAY:
                return False
            if color[v] == WHITE and not dfs(v):
                return False
        color[u] = BLACK
        return True

    for node in graph:
        if color[node] == WHITE:
            if not dfs(node):
                return False
    return True

@app.post("/pipelines/parse")
async def parse_pipeline(payload: PipelineModel):
    num_nodes = len(payload.nodes or [])
    num_edges = len(payload.edges or [])
    dag = is_dag(payload.nodes or [], payload.edges or [])
    return {"num_nodes": num_nodes, "num_edges": num_edges, "is_dag": dag}
