import { Button } from '@heroui/react';

const items = [
  { id: 'ims-products', label: 'IMS Products' },
  { id: 'oms-catalog', label: 'OMS Catalog' },
  { id: 'oms-orders', label: 'OMS Orders' },
];

export default function Sidebar({ active, onNavigate }: any) {
  return (
    <aside className="w-56 border-r border-default-200 bg-default-50 min-h-0 shrink-0">
      <div className="p-3 space-y-2">
        {items.map((item) => (
          <Button
            key={item.id}
            variant={active === item.id ? 'primary' : 'ghost'}
            className="w-full justify-start"
            onPress={() => onNavigate(item.id)}
          >
            {item.label}
          </Button>
        ))}
      </div>
    </aside>
  );
}
