import { useEffect, useState } from 'react';
import { Button, Card, Chip } from '@heroui/react';

export default function OmsCatalogPage({ onSelectProduct }: any) {
  const [products, setProducts] = useState<any[]>([]);
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [hasNext, setHasNext] = useState(false);
  const [hasPrevious, setHasPrevious] = useState(false);

  useEffect(() => {
    fetch(`/api/store/products?page=${page}&size=${size}`)
      .then((r) => r.json())
      .then((data) => {
        const items = Array.isArray(data) ? data : (data.items || []);
        setProducts(items);
        if (Array.isArray(data)) {
          setTotalPages(items.length > 0 ? 1 : 0);
          setTotalElements(items.length);
          setHasNext(false);
          setHasPrevious(false);
        } else {
          setTotalPages(data.totalPages || 0);
          setTotalElements(data.totalElements || 0);
          setHasNext(Boolean(data.hasNext));
          setHasPrevious(Boolean(data.hasPrevious));
        }
      });
  }, [page, size]);

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-semibold">Store Catalog</h1>
        <div className="flex items-center gap-2">
          <span className="text-sm text-default-500">Page size</span>
          <select
            className="border border-default-300 rounded px-2 py-1 bg-white"
            value={size}
            onChange={(e) => {
              setSize(Number(e.target.value));
              setPage(0);
            }}
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {products.map((p) => (
          <Card key={p.id}>
            <Card.Header className="flex justify-between items-center">
              <Card.Title>{p.name}</Card.Title>
              <Chip color={p.inStock ? 'success' : 'danger'} size="sm">
                <Chip.Label>{p.inStock ? 'In Stock' : 'Out of Stock'}</Chip.Label>
              </Chip>
            </Card.Header>
            <Card.Content className="space-y-2">
              <p className="text-default-500 text-sm">{p.category}</p>
              <p>{p.description || 'No description'}</p>
              <p className="font-medium">${Number(p.price).toFixed(2)}</p>
              <Button variant="primary" onPress={() => onSelectProduct(p.id)}>View</Button>
            </Card.Content>
          </Card>
        ))}
      </div>

      <div className="flex justify-between items-center mt-5">
        <p className="text-sm text-default-500">
          Showing page {totalPages === 0 ? 0 : page + 1} of {totalPages} ({totalElements} total)
        </p>
        <div className="flex gap-2">
          <Button variant="outline" isDisabled={!hasPrevious} onPress={() => setPage((p) => Math.max(p - 1, 0))}>Previous</Button>
          <Button variant="outline" isDisabled={!hasNext} onPress={() => setPage((p) => p + 1)}>Next</Button>
        </div>
      </div>
    </div>
  );
}
