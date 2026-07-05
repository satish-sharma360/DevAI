import { StateGraph } from "@langchain/langgraph";
import { WorkspaceState } from "./state";
import { developerAgent, productManagerAgent, qaCompilerAgent } from "./agent";

function whereShouldGo(state: typeof WorkspaceState.State) {
  if (!state.isVerified && (state.currentIteration || 0) < 3) {
    return "developer";
  } else {
    return "__end__";
  }
}

export const workflow = new StateGraph(WorkspaceState)
  .addNode("pm", productManagerAgent)
  .addNode("developer", developerAgent)
  .addNode("qa", qaCompilerAgent)
  .addEdge("__start__", "pm")
  .addEdge("pm", "developer")
  .addEdge("developer", "qa")
  .addConditionalEdges("qa", whereShouldGo, {
    developer: "developer",
    __end__: "__end__",
  });