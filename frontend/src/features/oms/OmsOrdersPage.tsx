import { useEffect, useState } from 'react';
import { Button, Table } from '@heroui/react';

export default function OmsOrdersPage({ onSelectOrder }: any) {
  const [orders, setOrders] = useState<any[]>([]);
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [hasNext, setHasNext] = useState(false);
  const [hasPrevious, setHasPrevious] = useState(false);

  useEffect(() => {
    fetch(`/api/orders?page=${page}&size=${size}`)
      .then((r) => r.json())
      .then((data) => {
        const items = Array.isArray(data) ? data : (data.items || []);
        setOrders(items);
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
        <h1 className="text-2xl font-semibold">Order History</h1>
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

      <Table>
        <Table.ScrollContainer>
          <Table.Content aria-label="Orders table">
            <Table.Header>
              <Table.Column isRowHeader>ID</Table.Column>
              <Table.Column>STATUS</Table.Column>
              <Table.Column>USER</Table.Column>
              <Table.Column>PRODUCT</Table.Column>
              <Table.Column>QTY</Table.Column>
              <Table.Column>TOTAL</Table.Column>
              <Table.Column>DETAIL</Table.Column>
            </Table.Header>
            <Table.Body>
              {orders.map((o) => (
                <Table.Row key={o.id}>
                  <Table.Cell>{o.id}</Table.Cell>
                  <Table.Cell>{o.status}</Table.Cell>
                  <Table.Cell>{o.userId}</Table.Cell>
                  <Table.Cell>{o.productName}</Table.Cell>
                  <Table.Cell>{o.quantity}</Table.Cell>
                  <Table.Cell>${Number(o.totalAmount).toFixed(2)}</Table.Cell>
                  <Table.Cell>
                    <Button size="sm" variant="outline" onPress={() => onSelectOrder(o.id)}>
                      View
                    </Button>
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
      </Table>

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
