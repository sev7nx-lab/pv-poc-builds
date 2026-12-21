// Test Worker for a Workers Builds security test. Returns only whether the secret is present, never its value.
export default {
  fetch(request, env) {
    return new Response(`pv-poc-builds ok; PV_CANARY present: ${typeof env.PV_CANARY === "string"}\n`);
  },
};
