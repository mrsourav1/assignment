import { useEffect, useState } from 'react';
import { Button, Card, Input, Label, TextField, Chip } from '@heroui/react';

export default function OmsProductDetailPage({ productId, currentUser, onBack, onOrderCreated }: any) {
  const [product, setProduct] = useState<any>(null);
  const [quantity, setQuantity] = useState('1');
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(`/api/store/products/${productId}`).then((r) => r.json()).then(setProduct);
  }, [productId]);

  const placeOrder = async () => {
    setError('');
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: currentUser.id,
        productId,
        quantity: Number(quantity),
      }),
    });

    if (!res.ok) {
      const data = await res.json();
      setError(data.message || 'Failed to place order');
      return;
    }

    const order = await res.json();
    onOrderCreated(order.id);
  };

  if (!product) return null;

  return (
    <div className="max-w-2xl">
      <Button variant="ghost" onPress={onBack} className="mb-4">← Back to catalog</Button>
      <Card>
        <Card.Header className="flex justify-between items-center">
          <Card.Title>{product.name}</Card.Title>
          <Chip color={product.inStock ? 'success' : 'danger'} size="sm">
            <Chip.Label>{product.inStock ? 'In Stock' : 'Out of Stock'}</Chip.Label>
          </Chip>
        </Card.Header>
        <Card.Content className="space-y-4">
          <p className="text-default-500">{product.category}</p>
          <p>{product.description || 'No description'}</p>
          <p className="font-medium">${Number(product.price).toFixed(2)}</p>

          <div className="flex items-end gap-3">
            <TextField>
              <Label>Quantity</Label>
              <Input
                type="number"
                min="1"
                max="999"
                value={quantity}
                onChange={(e: any) => setQuantity(e.target.value)}
              />
            </TextField>
            <Button variant="primary" isDisabled={!product.inStock} onPress={placeOrder}>Place Order</Button>
          </div>

          {error ? <p className="text-danger text-sm">{error}</p> : null}
        </Card.Content>
      </Card>
    </div>
  );
}
