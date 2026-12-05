import { createClient } from "npm:@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function reply(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...cors, "Content-Type": "application/json" },
  });
}

// Public customer registration. Creates a pre-confirmed account for
// <phone>@sweetcorner.app so customers can sign in right away, while
// e-mail confirmation stays ON for real addresses (protects the admin account).
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return reply({ error: "method_not_allowed" }, 405);

  let payload: { name?: unknown; phone?: unknown; password?: unknown };
  try {
    payload = await req.json();
  } catch {
    return reply({ error: "bad_request" }, 400);
  }

  const name = String(payload.name ?? "").replace(/[\u0000-\u001f\u007f]/g, "").trim();
  const phone = String(payload.phone ?? "");
  const password = String(payload.password ?? "");

  if (name.length < 2 || name.length > 40) return reply({ error: "invalid_name" }, 400);
  if (!/^07[789][0-9]{7}$/.test(phone)) return reply({ error: "invalid_phone" }, 400);
  if (password.length < 6 || password.length > 72) return reply({ error: "invalid_password" }, 400);

  const admin = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    { auth: { persistSession: false, autoRefreshToken: false } },
  );

  const { error } = await admin.auth.admin.createUser({
    email: `${phone}@sweetcorner.app`,
    password,
    email_confirm: true,
    user_metadata: { name },
  });

  if (error) {
    if (/already|registered|exists/i.test(error.message)) return reply({ error: "phone_exists" }, 409);
    return reply({ error: "create_failed" }, 400);
  }
  return reply({ ok: true });
});
