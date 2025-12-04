import { create } from "zustand";

const useStore = create((set) => ({
  nodes: [],
  edges: [],

  setNodes: (update) =>
    set((state) => ({
      nodes: typeof update === "function" ? update(state.nodes) : update,
    })),

  setEdges: (update) =>
    set((state) => ({
      edges: typeof update === "function" ? update(state.edges) : update,
    })),
}));

export default useStore;
