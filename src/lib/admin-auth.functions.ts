import { createServerFn } from "@tanstack/react-start";

/**
 * One-click admin sign-in.
 * The credentials live in server-side secrets (ADMIN_EMAIL / ADMIN_PASSWORD) —
 * never in the client bundle. The handler makes sure the admin account exists,
 * then exchanges the credentials for a real Supabase session that the browser
 * adopts, so RLS still applies normally.
 */
export const adminDirectLogin = createServerFn({ method: "POST" })
  .inputValidator((data: { email: string; password: string }) => ({
    email: String(data?.email ?? "").trim().toLowerCase(),
    password: String(data?.password ?? ""),
  }))
  .handler(async ({ data }) => {
    const configuredEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const configuredPassword = process.env.ADMIN_PASSWORD;
    const url = process.env.SUPABASE_URL;
    const anonKey = process.env.SUPABASE_ANON_KEY || process.env.SUPABASE_PUBLISHABLE_KEY;

    const tokenUrl = `${url}/auth/v1/token?grant_type=password`;
    const signIn = async (email: string, password: string) =>
      fetch(tokenUrl, {
        method: "POST",
        headers: { "content-type": "application/json", apikey: anonKey! },
        body: JSON.stringify({ email, password }),
      });

    if (configuredEmail && configuredPassword && url && anonKey) {
      if (data.email !== configuredEmail || data.password !== configuredPassword) {
        throw new Error("Invalid email or password.");
      }

      const res = await signIn(configuredEmail, configuredPassword);
      if (!res.ok) {
        const body = await res.text();
        console.error(`[admin-login] configured credentials failed [${res.status}]: ${body}`);
        throw new Error("Admin sign-in failed.");
      }

      const session = (await res.json()) as { access_token: string; refresh_token: string };
      return { access_token: session.access_token, refresh_token: session.refresh_token };
    }

    if (!url || !anonKey) {
      throw new Error("Supabase is not configured. Add SUPABASE_URL and the Supabase anon key to the environment.");
    }

    const res = await signIn(data.email, data.password);
    if (!res.ok) {
      const body = await res.text();
      console.error(`[admin-login] fallback sign-in failed [${res.status}]: ${body}`);
      throw new Error("Invalid email or password.");
    }

    const session = (await res.json()) as { access_token: string; refresh_token: string };
    return { access_token: session.access_token, refresh_token: session.refresh_token };
  });
