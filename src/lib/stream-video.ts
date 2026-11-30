import "server-only";
import { StreamClient } from "@stream-io/node-sdk";

/**
 * Server-side Stream Video client.
 * Handles call creation, OpenAI realtime connection, user upserts,
 * token generation, and webhook signature verification.
 */
export const streamVideo = new StreamClient(
  process.env.NEXT_PUBLIC_STREAM_VIDEO_API_KEY!,
  process.env.STREAM_VIDEO_SECRET_KEY!
);
