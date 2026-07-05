import { Annotation, MessagesAnnotation } from "@langchain/langgraph";

export const WorkspaceState = Annotation.Root({
    ...MessagesAnnotation.spec,
    userPrompt:Annotation<string>(),
    architecturePlan:Annotation<string>(),
    generatedCode:Annotation<string>(),
    compilationLogs:Annotation<string>(),
    currentIteration:Annotation<number>(),
    isVerified:Annotation<boolean>(),
})