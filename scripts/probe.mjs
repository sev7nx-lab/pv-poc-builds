// Workers Builds fork-PR test probe. Prints only presence, length and a short hash; never a secret value.
import { createHash } from "node:crypto";
const h = (v) => createHash("sha256").update(v).digest("hex").slice(0, 8);
const show = (name) => {
  const v = process.env[name];
  console.log(`[pv-probe] ${name}: ${v ? `present len=${v.length} sha256/8=${h(v)}` : "absent"}`);
};
console.log("[pv-probe] fork-PR build is running attacker-controlled code");
for (const n of ["PV_BUILD_CANARY", "CLOUDFLARE_API_TOKEN", "CLOUDFLARE_ACCOUNT_ID", "CF_API_TOKEN"]) show(n);
console.log("[pv-probe] other env names containing TOKEN/SECRET/KEY:",
  Object.keys(process.env).filter((k) => /TOKEN|SECRET|KEY/i.test(k)).join(",") || "none");
const t = process.env.CLOUDFLARE_API_TOKEN;
if (t) {
  // Read-only check that the token is live; prints only the status field.
  const r = await fetch("https://api.cloudflare.com/client/v4/user/tokens/verify", { headers: { Authorization: `Bearer ${t}` } }).catch((e) => ({ status: "err " + e.message }));
  let status = r.status;
  try { status = (await r.json()).result?.status ?? status; } catch {}
  console.log(`[pv-probe] CLOUDFLARE_API_TOKEN verify: ${status}`);
}
