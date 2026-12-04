import { useState } from 'react';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturesBar from './components/FeaturesBar';
import BrandMarquee from './components/BrandMarquee';
import ShopByCategory from './components/ShopByCategory';
import BestSellers from './components/BestSellers';
import PromoBanners from './components/PromoBanners';
import LatestProducts from './components/LatestProducts';
import CustomerFeedback from './components/CustomerFeedback';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';
import ProductDetail from './components/ProductDetail';
import CollectionPage from './components/CollectionPage';
import CartDrawer from './components/CartDrawer';
import type { CartItem } from './components/CartDrawer';
import { getProductById } from './data/products';
import './App.css';

interface CartEntry {
  id: string;
  productId: string;
  variant: string;
  quantity: number;
}

function App() {
  const [currentView, setCurrentView] = useState<'home' | 'collection' | 'product'>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [cartItems, setCartItems] = useState<CartEntry[]>([]);

  const handleGoHome = () => {
    setCurrentView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCollectionPage = () => {
    setCurrentView('collection');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenProductPage = (productId: string) => {
    setSelectedProductId(productId);
    setCurrentView('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateQuantity = (id: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveItem(id);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: newQty } : item))
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddToCart = ({
    productId,
    variant,
    quantity = 1,
  }: {
    productId: string;
    variant?: string;
    quantity?: number;
  }) => {
    const product = getProductById(productId);
    if (!product) return;

    const resolvedVariant = variant ?? `${product.category} • Standard Fit`;
    const addQty = Math.max(1, quantity);

    setCartItems((prev) => {
      const existing = prev.find(
        (i) => i.productId === productId && i.variant === resolvedVariant
      );
      if (existing) {
        return prev.map((i) =>
          i.id === existing.id ? { ...i, quantity: i.quantity + addQty } : i
        );
      }
      return [
        ...prev,
        {
          id: `${productId}::${resolvedVariant}`,
          productId,
          variant: resolvedVariant,
          quantity: addQty,
        },
      ];
    });
    setIsCartOpen(true);
  };

  const resolvedCartItems: CartItem[] = cartItems
    .map((entry) => {
      const product = getProductById(entry.productId);
      if (!product) return null;
      return {
        id: entry.id,
        productId: entry.productId,
        name: product.name,
        variant: entry.variant,
        price: product.price,
        quantity: entry.quantity,
        image: product.image,
      };
    })
    .filter((item): item is CartItem => item !== null);

  const totalCartCount = resolvedCartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <div className="app-container">
      <Preloader />
      <Navbar
        onOpenCart={() => setIsCartOpen(true)}
        cartCount={totalCartCount}
        onGoHome={handleGoHome}
        onOpenCollectionPage={handleOpenCollectionPage}
      />
      <main className="main-content">
        {currentView === 'home' && (
          <>
            <Hero
              onOpenCart={() => setIsCartOpen(true)}
              onAddToCart={handleAddToCart}
            />
            <FeaturesBar />
            <ShopByCategory onCategorySelect={handleOpenCollectionPage} />
            <BestSellers
              onAddToCart={handleAddToCart}
              onOpenProductPage={handleOpenProductPage}
            />
            <PromoBanners />
            <BrandMarquee />
            <LatestProducts
              onAddToCart={handleAddToCart}
              onOpenProductPage={handleOpenProductPage}
            />
            <CustomerFeedback />
            <FaqSection />
          </>
        )}
        {currentView === 'collection' && (
          <CollectionPage
            onBackToHome={handleGoHome}
            onAddToCart={handleAddToCart}
            onOpenProductPage={handleOpenProductPage}
          />
        )}
        {currentView === 'product' && (
          <ProductDetail
            productId={selectedProductId ?? ''}
            onBackToHome={handleGoHome}
            onAddToCart={handleAddToCart}
          />
        )}
      </main>
      <Footer />
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={resolvedCartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />
    </div>
  );
}

export default App;
