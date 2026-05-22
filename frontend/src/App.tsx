import { useState } from 'react';
import AppLayout from './components/layout/AppLayout';
import ProductListPage from './features/products/ProductListPage';
import ProductDetailPage from './features/products/ProductDetailPage';
import OmsCatalogPage from './features/oms/OmsCatalogPage';
import OmsProductDetailPage from './features/oms/OmsProductDetailPage';
import OmsOrdersPage from './features/oms/OmsOrdersPage';
import OmsOrderDetailPage from './features/oms/OmsOrderDetailPage';

const USERS = [
  { id: 1, name: 'Alice Martin', email: 'alice@marketnode.com' },
  { id: 2, name: 'Bob Chen', email: 'bob@marketnode.com' },
  { id: 3, name: 'Carol Smith', email: 'carol@marketnode.com' },
];

function App() {
  const [activeNav, setActiveNav] = useState('ims-products');
  const [selectedProductId, setSelectedProductId] = useState<any>(null);
  const [selectedStoreProductId, setSelectedStoreProductId] = useState<any>(null);
  const [selectedOrderId, setSelectedOrderId] = useState<any>(null);
  const [currentUser, setCurrentUser] = useState(USERS[0]);

  const content = (() => {
    if (activeNav === 'ims-products') {
      if (selectedProductId) {
        return <ProductDetailPage id={selectedProductId} onBack={() => setSelectedProductId(null)} />;
      }
      return <ProductListPage onSelectProduct={(id: any) => setSelectedProductId(id)} />;
    }

    if (activeNav === 'oms-catalog') {
      if (selectedStoreProductId) {
        return (
          <OmsProductDetailPage
            productId={selectedStoreProductId}
            currentUser={currentUser}
            onBack={() => setSelectedStoreProductId(null)}
            onOrderCreated={(orderId: number) => {
              setSelectedStoreProductId(null);
              setSelectedOrderId(orderId);
              setActiveNav('oms-orders');
            }}
          />
        );
      }
      return <OmsCatalogPage onSelectProduct={(id: any) => setSelectedStoreProductId(id)} />;
    }

    if (selectedOrderId) {
      return <OmsOrderDetailPage orderId={selectedOrderId} onBack={() => setSelectedOrderId(null)} />;
    }

    return <OmsOrdersPage onSelectOrder={(id: any) => setSelectedOrderId(id)} />;
  })();

  return (
    <AppLayout
      currentUser={currentUser}
      users={USERS}
      onUserChange={setCurrentUser}
      activeNav={activeNav}
      onNavigate={(nav: string) => {
        setActiveNav(nav);
        setSelectedProductId(null);
        setSelectedStoreProductId(null);
        setSelectedOrderId(null);
      }}
    >
      {content}
    </AppLayout>
  );
}

export default App;
