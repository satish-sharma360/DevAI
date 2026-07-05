import express from "express";
import cors from "cors";
import type { Request, Response } from "express";
import { WorkspaceState } from "./src/state";
import { workflow } from "./src/graph";

const app = express();
app.use(
  cors({
    origin: process.env.FRONTEND_URL,
  }),
);
app.use(express.json());

const PORT = process.env.PORT || 4200;



const graphInstance = workflow.compile();

app.post(
  "/api/pipeline/execute",
  async (req: Request, res: Response): Promise<any> => {
    const { prompt } = req.body;

    if (!prompt) {
        console.log("Prompt is missing")
      return res
        .status(400)
        .json({ success: false, error: "Missing prompt payload parameters." });
    }

    try {
      const inputMemoryConfig: typeof WorkspaceState.State = {
        userPrompt: prompt,
        architecturePlan: "",
        generatedCode: "",
        compilationLogs: "",
        currentIteration: 0,
        isVerified: false,
        messages: [],
      };

      const outputResultState = await graphInstance.invoke(inputMemoryConfig);

      return res.status(200).json({
        success: true,
        architectureBlueprint: outputResultState.architecturePlan,
        finalCode: outputResultState.generatedCode,
        isVerified: outputResultState.isVerified,
        totalLoops: outputResultState.currentIteration,
        compilationReport: outputResultState.compilationLogs,
        messageLogs: outputResultState.messages.map((m) => m.content),
      });
    } catch (error) {
        console.log("Error" , error)
      return res.status(500).json({ success: false, error });
    }
  },
);

app.listen(PORT, () => {
  console.log(
    `\n===============================================================`,
  );
  console.log(`🤖 Clean DevAI Autonomous Backend active on Port: ${PORT}`);
  console.log(
    `===============================================================\n`,
  );
});
