export const generateOrderNumber = () => `TH-${Date.now().toString().slice(-8)}`;

export const generateEstimatedDelivery = () => new Date(
  Date.now() + 5 * 24 * 60 * 60 * 1000,
).toLocaleDateString("es-MX", {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric",
});
