import { useEffect, useState } from 'react';
import { Button, Card } from '@heroui/react';

export default function OmsOrderDetailPage({ orderId, onBack }: any) {
  const [order, setOrder] = useState<any>(null);
  const [error, setError] = useState('');

  const load = () => {
    fetch(`/api/orders/${orderId}`).then((r) => r.json()).then(setOrder);
  };

  useEffect(() => {
    load();
  }, [orderId]);

  const cancel = async () => {
    setError('');
    const res = await fetch(`/api/orders/${orderId}/cancel`, { method: 'POST' });
    if (!res.ok) {
      const data = await res.json();
      setError(data.message || 'Failed to cancel order');
      return;
    }
    load();
  };

  if (!order) return null;

  return (
    <div className="max-w-2xl">
      <Button variant="ghost" onPress={onBack} className="mb-4">← Back to orders</Button>
      <Card>
        <Card.Header>
          <Card.Title>Order #{order.id}</Card.Title>
        </Card.Header>
        <Card.Content className="space-y-2">
          <p><span className="font-medium">Status:</span> {order.status}</p>
          <p><span className="font-medium">User ID:</span> {order.userId}</p>
          <p><span className="font-medium">Product:</span> {order.productName}</p>
          <p><span className="font-medium">Quantity:</span> {order.quantity}</p>
          <p><span className="font-medium">Unit Price:</span> ${Number(order.unitPrice).toFixed(2)}</p>
          <p><span className="font-medium">Total:</span> ${Number(order.totalAmount).toFixed(2)}</p>
          <p><span className="font-medium">Placed At:</span> {order.placedAt}</p>

          <div className="pt-2">
            <Button variant="outline" isDisabled={order.status !== 'CREATED'} onPress={cancel}>
              Cancel Order
            </Button>
            {error ? <p className="text-danger text-sm mt-2">{error}</p> : null}
          </div>
        </Card.Content>
      </Card>
    </div>
  );
}
