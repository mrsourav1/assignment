import { useState } from 'react';
import { Modal, Button, TextField, Input, Label } from '@heroui/react';

const CATEGORIES = [
  { value: 'Electronics', label: 'Electronics' },
  { value: 'Clothing', label: 'Clothing' },
  { value: 'HomeAndGarden', label: 'Home & Garden' },
  { value: 'Sports', label: 'Sports' },
  { value: 'Books', label: 'Books' },
  { value: 'Other', label: 'Other' },
];

export default function AddProductModal({ isOpen, onClose, onCreated }: any) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Electronics');
  const [price, setPrice] = useState('');

  const handleSubmit = async () => {
    if (!name.trim()) {
      window.alert('Product name is required');
      return;
    }

    const parsedPrice = Number(price);
    if (Number.isNaN(parsedPrice)) {
      window.alert('Price is required');
      return;
    }
    if (parsedPrice < 0) {
      window.alert('Price cannot be negative');
      return;
    }

    const res = await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, description, category, price: parsedPrice, stock: 0 }),
    });

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      window.alert(data.message || 'Failed to add product');
      return;
    }

    setName('');
    setDescription('');
    setCategory('Electronics');
    setPrice('');
    onCreated();
  };

  return (
    <Modal>
      <Modal.Backdrop isOpen={isOpen} onOpenChange={(open: boolean) => { if (!open) onClose(); }}>
        <Modal.Container size="lg">
          <Modal.Dialog>
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Heading>Add Product</Modal.Heading>
            </Modal.Header>
            <Modal.Body>
              <div className="flex flex-col gap-4">
                <TextField isRequired>
                  <Label>Name</Label>
                  <Input value={name} onChange={(e: any) => setName(e.target.value)} />
                </TextField>
                <TextField>
                  <Label>Category</Label>
                  <select
                    className="border border-default-300 rounded px-2 py-2 bg-white"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.value} value={c.value}>{c.label}</option>
                    ))}
                  </select>
                </TextField>
                <TextField>
                  <Label>Description</Label>
                  <Input value={description} onChange={(e: any) => setDescription(e.target.value)} />
                </TextField>
                <TextField isRequired>
                  <Label>Price</Label>
                  <Input type="number" min="0" step="0.01" value={price} onChange={(e: any) => setPrice(e.target.value)} />
                </TextField>
              </div>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="outline" onPress={onClose}>Cancel</Button>
              <Button variant="primary" onPress={handleSubmit}>Save</Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}
