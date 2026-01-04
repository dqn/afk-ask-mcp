import type { Client, Message } from "discord.js";
import { getDiscordClient, getTargetChannel } from "./discord.js";

export async function askQuestion(question: string): Promise<string> {
  const client = await getDiscordClient();
  const channel = await getTargetChannel();

  // 質問メッセージを送信
  const sentMessage = await channel.send(question);

  // リプライを待機
  const answer = await waitForReply(client, sentMessage);

  return answer;
}

function waitForReply(client: Client, targetMessage: Message): Promise<string> {
  return new Promise((resolve) => {
    const handler = (message: Message): void => {
      // リプライかどうかを確認
      if (!message.reference) {
        return;
      }

      // 送信したメッセージへのリプライかを確認
      if (message.reference.messageId !== targetMessage.id) {
        return;
      }

      // Bot 自身のメッセージは無視
      if (message.author.bot) {
        return;
      }

      // リスナーを解除して結果を返す
      client.off("messageCreate", handler);
      resolve(message.content);
    };

    client.on("messageCreate", handler);
  });
}
