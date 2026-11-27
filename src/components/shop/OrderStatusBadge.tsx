import { ORDER_STATUS, type OrderStatusKey } from '@/lib/shop';

export default function OrderStatusBadge({ status }: { status: OrderStatusKey }) {
  const s = ORDER_STATUS[status];
  return <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${s.badge}`}>{s.label}</span>;
}
