import { Client, GatewayIntentBits, TextChannel } from "discord.js";

let client: Client | null = null;

function getEnvVar(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`環境変数 ${name} が設定されていません`);
  }
  return value;
}

export async function getDiscordClient(): Promise<Client> {
  if (client) {
    return client;
  }

  const token = getEnvVar("AFK_ASK_MCP_DISCORD_TOKEN");

  client = new Client({
    intents: [
      GatewayIntentBits.Guilds,
      GatewayIntentBits.GuildMessages,
      GatewayIntentBits.MessageContent,
    ],
  });

  await client.login(token);

  return client;
}

export async function getTargetChannel(): Promise<TextChannel> {
  const channelId = getEnvVar("AFK_ASK_MCP_DISCORD_CHANNEL_ID");
  const discordClient = await getDiscordClient();

  const channel = await discordClient.channels.fetch(channelId);
  if (!channel || !channel.isTextBased()) {
    throw new Error(
      `チャンネル ${channelId} が見つからないか、テキストチャンネルではありません`,
    );
  }

  return channel as TextChannel;
}
