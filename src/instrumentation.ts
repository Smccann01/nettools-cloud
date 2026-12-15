export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    try {
      const { startCounters } = await import("./portfolio-counts");
      startCounters();
    } catch { console.warn("Aggregate reporting unavailable"); }
  }
}
