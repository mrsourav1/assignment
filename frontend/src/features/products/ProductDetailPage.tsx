import { useEffect, useState } from 'react';
import { Button, Card, TextField, Input, Label, Chip } from '@heroui/react';

const CATEGORIES = [
  { value: 'Electronics', label: 'Electronics' },
  { value: 'Clothing', label: 'Clothing' },
  { value: 'HomeAndGarden', label: 'Home & Garden' },
  { value: 'Sports', label: 'Sports' },
  { value: 'Books', label: 'Books' },
  { value: 'Other', label: 'Other' },
];

const categoryLabel = (value: string) => CATEGORIES.find((c) => c.value === value)?.label || value;

export default function ProductDetailPage({ id, onBack }: any) {
  const [product, setProduct] = useState<any>(null);
  const [editData, setEditData] = useState<any>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [stockAmount, setStockAmount] = useState('');

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then((r) => r.json())
      .then((data) => setProduct(data));
  }, [id]);

  const handleEdit = () => {
    setEditData({ name: product.name, description: product.description || '', category: product.category || 'Electronics', price: product.price });
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setEditData(null);
    setIsEditing(false);
  };

  const handleUpdate = async () => {
    const parsedPrice = Number(editData.price);
    if (Number.isNaN(parsedPrice)) {
      window.alert('Price is required');
      return;
    }
    if (parsedPrice < 0) {
      window.alert('Price cannot be negative');
      return;
    }

    const res = await fetch(`/api/products/${product.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...product, ...editData, price: parsedPrice }),
    });

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      window.alert(data.message || 'Failed to update product');
      return;
    }

    window.location.reload();
  };

  const handleStockAdjust = async () => {
    const amount = Number(stockAmount);
    if (!Number.isInteger(amount)) {
      window.alert('Stock adjustment must be an integer');
      return;
    }

    const nextStock = Number(product.stock) + amount;
    if (nextStock < 0) {
      window.alert('Stock cannot be negative');
      return;
    }

    const res = await fetch(`/api/products/${product.id}/stock?amount=${amount}`, {
      method: 'PATCH',
    });

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      window.alert(data.message || 'Failed to adjust stock');
      return;
    }

    const data = await res.json();
    setProduct(data);
    setStockAmount('');
  };

  const handleDelete = async () => {
    const confirmed = window.confirm(`Delete "${product.name}"? This cannot be undone.`);
    if (!confirmed) return;

    const res = await fetch(`/api/products/${product.id}`, { method: 'DELETE' });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      window.alert(data.message || 'Failed to delete product');
      return;
    }
    onBack();
  };

  if (!product) return null;

  return (
    <div className="max-w-2xl">
      <Button variant="ghost" onPress={onBack} className="mb-4">
        ← Back to products
      </Button>

      <Card className="mb-6">
        <Card.Header className="flex justify-between items-center">
          <Card.Title>Product Detail</Card.Title>
          <div className="flex items-center gap-2">
            <Chip size="sm" color={product.stock > 0 ? 'success' : 'danger'}>
              <Chip.Label>Stock: {product.stock}</Chip.Label>
            </Chip>
            {!isEditing && (
              <>
                <Button size="sm" variant="outline" onPress={handleEdit}>Edit</Button>
                <Button size="sm" variant="outline" color="danger" onPress={handleDelete}>Delete</Button>
              </>
            )}
          </div>
        </Card.Header>
        <Card.Content className="flex flex-col gap-4">
          {isEditing ? (
            <>
              <TextField>
                <Label>Name</Label>
                <Input
                  value={editData.name}
                  onChange={(e: any) => setEditData({ ...editData, name: e.target.value })}
                />
              </TextField>
              <TextField>
                <Label>Category</Label>
                <select
                  className="border border-default-300 rounded px-2 py-2 bg-white"
                  value={editData.category}
                  onChange={(e) => setEditData({ ...editData, category: e.target.value })}
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.value} value={c.value}>{c.label}</option>
                  ))}
                </select>
              </TextField>
              <TextField>
                <Label>Description</Label>
                <Input
                  value={editData.description}
                  onChange={(e: any) => setEditData({ ...editData, description: e.target.value })}
                />
              </TextField>
              <TextField>
                <Label>Price</Label>
                <Input
                  type="number"
                  min="0"
                  step="0.01"
                  value={String(editData.price)}
                  onChange={(e: any) => setEditData({ ...editData, price: Number(e.target.value) })}
                />
              </TextField>
              <div className="flex gap-2">
                <Button variant="primary" onPress={handleUpdate}>Save Changes</Button>
                <Button variant="outline" onPress={handleCancelEdit}>Cancel</Button>
              </div>
            </>
          ) : (
            <>
              <div>
                <p className="text-sm text-default-500">Name</p>
                <p className="font-medium">{product.name}</p>
              </div>
              <div>
                <p className="text-sm text-default-500">Category</p>
                <p>{categoryLabel(product.category) || '—'}</p>
              </div>
              <div>
                <p className="text-sm text-default-500">Description</p>
                <p>{product.description || '—'}</p>
              </div>
              <div>
                <p className="text-sm text-default-500">Price</p>
                <p className="font-medium">${product.price?.toFixed(2)}</p>
              </div>
            </>
          )}
        </Card.Content>
      </Card>

      <Card>
        <Card.Header>
          <Card.Title>Adjust Stock</Card.Title>
        </Card.Header>
        <Card.Content>
          <div className="flex gap-3 items-end">
            <TextField>
              <Label>Amount</Label>
              <Input
                placeholder="e.g. 5 or -3"
                value={stockAmount}
                onChange={(e: any) => setStockAmount(e.target.value)}
              />
            </TextField>
            <Button variant="primary" onPress={handleStockAdjust}>Adjust</Button>
          </div>
        </Card.Content>
      </Card>
    </div>
  );
}
