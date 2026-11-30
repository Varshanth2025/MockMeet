import "server-only";
import { StreamChat } from "stream-chat";

/**
 * Server-side Stream Chat singleton.
 * Used for post-meeting chat: the agent responds to user messages
 * about the meeting summary via GPT-4o.
 */
export const streamChat = StreamChat.getInstance(
  process.env.NEXT_PUBLIC_STREAM_CHAT_API_KEY!,
  process.env.STREAM_CHAT_SECRET_KEY!
);
