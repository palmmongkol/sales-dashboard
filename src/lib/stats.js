// src/lib/stats.js
export function calcStats(orders, returns) {
  const active = orders.filter(o => !o.cancelled);
  const totalSale = active.reduce((s, o) => s + (o.price * o.qty) + o.shipping, 0);
  const totalProduct = active.reduce((s, o) => s + o.price * o.qty, 0);
  const totalShipping = active.reduce((s, o) => s + o.shipping, 0);
  const totalQty = active.reduce((s, o) => s + o.qty, 0);
  const totalWeight = active.reduce((s, o) => s + o.weight * o.qty, 0);
  const boxes = active.length;
  const avgWeightPerBox = boxes > 0 ? totalWeight / boxes : 0;
  const newCustomers = active.filter(o => o.isNew).length;
  const cancelled = orders.filter(o => o.cancelled).length;
  const totalReturn = returns.reduce((s, r) => s + r.amount, 0);
  const returnWeight = returns.reduce((s, r) => s + r.weight, 0);
  const netIncome = totalSale - totalReturn;
  const avgPricePerKg = totalWeight > 0 ? totalProduct / totalWeight : 0;
  return {
    totalSale, totalProduct, totalShipping, totalQty, totalWeight,
    boxes, avgWeightPerBox, newCustomers, cancelled, totalReturn,
    returnWeight, netIncome, avgPricePerKg,
    totalOrders: orders.length, paidOrders: active.length,
  };
}
