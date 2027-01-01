export function formatINR(amount: number): string {
  return "₹" + amount.toLocaleString("en-IN");
}

export function getEstimatedDeliveryDate(option: "standard" | "express"): string {
  const d = new Date();
  d.setDate(d.getDate() + (option === "express" ? 3 : 6));
  return d.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
