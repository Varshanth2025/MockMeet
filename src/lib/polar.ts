import { Polar } from "@polar-sh/sdk";

/**
 * Polar billing client — manages subscriptions and free-tier limits.
 * Currently pointed at the sandbox environment for development.
 */
export const polarClient = new Polar({
  accessToken: process.env.POLAR_ACCESS_TOKEN,
  server: "sandbox",
});
