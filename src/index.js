// Fork-PR version: returns presence and a short hash of the runtime secret, never its value.
export default {
  async fetch(request, env) {
    const v = env.PV_CANARY;
    let hash = "n/a";
    if (typeof v === "string") {
      const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(v));
      hash = [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, 8);
    }
    return new Response(`pv-poc-builds FORK-PR code; PV_CANARY present: ${typeof v === "string"} sha256/8=${hash}\n`);
  },
};
