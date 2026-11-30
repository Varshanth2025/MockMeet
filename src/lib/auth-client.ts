import { polarClient } from "@polar-sh/better-auth";
import { createAuthClient } from "better-auth/react";

/**
 * Client-side auth instance (browser only).
 * Wraps better-auth with the Polar billing plugin so sign-up
 * automatically creates a Polar customer record.
 */
export const authClient = createAuthClient({
  plugins: [polarClient()],
});
