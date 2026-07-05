import { AIMessage } from "@langchain/core/messages";
import type { WorkspaceState } from "./state";
import { llm } from "./model";

/**
 * Node 1: Product Manager Agent
 */
export async function productManagerAgent(state: typeof WorkspaceState.State) {

  const pmSystemPrompt = `
    You are an expert technical product manager. Analyze the user's software feature request.
    Produce a clear, concise architectural blueprint listing:
    1. The target folder structure.
    2. Core technical requirements.
    3. Essential edge cases to consider.
    
    User Request: "${state.userPrompt}"
  `;

  const response = await llm.invoke(pmSystemPrompt);
  const architectureBlueprint = String(response.content);

  return {
    architecturePlan: architectureBlueprint,
    currentIteration: 0,
    isVerified: false,
    messages: [
      new AIMessage({
        content: "PM Agent compiled personalized project specification map.",
      }),
    ],
  };
}

/**
 * Node 2: Developer Agent
 */

export async function developerAgent(state: typeof WorkspaceState.State) {
  const iteration = state.currentIteration || 0;



  const qaFeedbackContext =
    iteration > 0
      ? `CRITICAL BUG CORRECTION NEEDED FROM PREVIOUS ATTEMPT:\n${state.compilationLogs}\nPlease fix the bug listed above immediately.`
      : "This is the initial development run. Create clean boilerplate.";

  const developerSystemPrompt = `
    You are an elite TypeScript backend engineer. Write production-grade code that matches the following system specifications:
    
    ${state.architecturePlan}
    
    ${qaFeedbackContext}
    
    CRITICAL RULE: Return ONLY the raw code inside code blocks. Do not explain anything. Do not write text outside the code block.
  `;

  const response = await llm.invoke(developerSystemPrompt)

//   clean up code block backticks if returned by the llm

let cleanedCode = String(response.content).replace(/```typescript/g, "")
    .replace(/```javascript/g, "")
    .replace(/```/g, "")
    .trim();

  return {
    generatedCode: cleanedCode,
    currentIteration: iteration + 1,
    messages: [
      new AIMessage({
        content: `Developer Agent generated functional module iteration context.`,
      }),
    ],
  };
}

/**
 * Node 3: QA & Automated Compiler Agent
 */

export async function qaCompilerAgent(state: typeof WorkspaceState.State) {

  const activeCode = state.generatedCode || "";

  const qaSystemPrompt = `
    You are an automated code compilation auditor. Your job is to check if the generated code has syntax errors, broken TypeScript configurations, or security leaks.
    
    Code to Inspect:
    \`\`\`typescript
    ${state.generatedCode}
    \`\`\`
    
    Respond in EXACTLY the following format:
    PASSED: [true or false]
    LOGS: [If false, write out clear compilation errors. If true, write "0 Errors found."]
  `;

  const response = await llm.invoke(qaSystemPrompt);

  const feedbackString = String(response.content);

  const isVerified = feedbackString.includes("PASSED: true")
  const logLine = feedbackString.split("LOGS:")[1] || "Evaluation processed."

  return {
    compilationLogs: logLine.trim(),
    isVerified: isVerified,
    messages: [
      new AIMessage({
        content: `QA Evaluation finished. Result: ${isVerified ? "PASSED" : "FAILED"}`,
      }),
    ],
  };
}
