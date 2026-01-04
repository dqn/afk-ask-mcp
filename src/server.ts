import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { askQuestion } from "./askQuestion.js";

export function createServer(): McpServer {
  const server = new McpServer({
    name: "afk-ask-mcp",
    version: "1.0.0",
  });

  server.tool(
    "afk_ask",
    "ユーザーに質問を送信し、Discord 経由で応答を待つ",
    {
      question: z.string().describe("ユーザーへの質問内容"),
    },
    async ({ question }) => {
      const answer = await askQuestion(question);
      return {
        content: [{ type: "text", text: answer }],
      };
    },
  );

  return server;
}
