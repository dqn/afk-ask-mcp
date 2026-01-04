# afk-ask-mcp

An MCP server that sends questions to users via Discord and waits for their replies.

## Environment Variables

| Variable                         | Description                  |
| -------------------------------- | ---------------------------- |
| `AFK_ASK_MCP_DISCORD_TOKEN`      | Discord Bot token            |
| `AFK_ASK_MCP_DISCORD_CHANNEL_ID` | Channel ID to send questions |

## Usage

```bash
claude mcp add afk-ask \
  --env AFK_ASK_MCP_DISCORD_TOKEN=your-bot-token \
  --env AFK_ASK_MCP_DISCORD_CHANNEL_ID=your-channel-id \
  -- npx -y afk-ask-mcp
```

## Tool

### `afk_ask`

Sends a question to the configured Discord channel and waits for a reply.

**Parameters:**

- `question` (string): The question to ask the user

**Returns:** The content of the reply message

## Discord Bot Setup

1. Create a bot at [Discord Developer Portal](https://discord.com/developers/applications)
2. Enable **MESSAGE CONTENT INTENT** under Bot settings (Privileged Gateway Intents)
3. Invite the bot to your server with the following permissions:
   - Send Messages
   - Read Message History
   - View Channel

## License

MIT
