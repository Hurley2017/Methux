import { useCallback, useEffect, useState } from 'react';
import { AnnouncementBar } from './components/AnnouncementBar';
import { BrandStorySection } from './components/BrandStorySection';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { CollectionSection } from './components/CollectionSection';
import { CraftSpotlight } from './components/CraftSpotlight';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { GoldDivider } from './components/GoldDivider';
import { Hero } from './components/Hero';
import { LightboxModal } from './components/LightboxModal';
import { LookbookSection } from './components/LookbookSection';
import { MotionReelsSection } from './components/MotionReelsSection';
import { Navbar } from './components/Navbar';
import { ProductModal } from './components/ProductModal';
import { SearchOverlay } from './components/SearchOverlay';
import { SizeGuideModal } from './components/SizeGuideModal';
import { Toast } from './components/Toast';
import { BRAND_CONFIG } from './config/brand';
import { LOOKBOOK_ENTRIES, PRODUCTS } from './data/products';
import type { CartItem, CurrencyCode, GarmentSize, Product } from './types';

const CART_STORAGE_KEY = 'methux_cart_v1';
const WAITLIST_STORAGE_KEY = 'methux_waitlist_v1';
const CURRENCY_STORAGE_KEY = 'methux_currency_v1';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = window.localStorage.getItem(CART_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [currency, setCurrency] = useState<CurrencyCode>(() => {
    try {
      const raw = window.localStorage.getItem(CURRENCY_STORAGE_KEY);
      return raw === 'USD' ? 'USD' : 'INR';
    } catch {
      return 'INR';
    }
  });

  const [waitlistJoined, setWaitlistJoined] = useState<boolean>(() => {
    try {
      return Boolean(window.localStorage.getItem(WAITLIST_STORAGE_KEY));
    } catch {
      return false;
    }
  });

  const [promoApplied, setPromoApplied] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CURRENCY_STORAGE_KEY, currency);
    } catch {
      // ignore
    }
  }, [currency]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev));
    }, 2800);
  }, []);

  // Keyboard shortcut: "/" or Cmd/Ctrl+K opens quick search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      } else if (!isTyping && e.key === '/') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleAddToCart = useCallback(
    (product: Product, size: GarmentSize, quantity = 1, openCartAfter = false) => {
      setCart((prev) => {
        const existingIdx = prev.findIndex(
          (item) => item.productId === product.id && item.size === size,
        );
        if (existingIdx >= 0) {
          const next = [...prev];
          next[existingIdx] = {
            ...next[existingIdx],
            quantity: Math.min(10, next[existingIdx].quantity + quantity),
          };
          return next;
        }
        return [...prev, { productId: product.id, size, quantity }];
      });
      showToast(`Added ${product.shortName} (${size}) to bag`);
      if (openCartAfter) setCartOpen(true);
    },
    [showToast],
  );

  const handleUpdateQty = useCallback((productId: string, size: GarmentSize, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }, []);

  const handleRemoveItem = useCallback((productId: string, size: GarmentSize) => {
    setCart((prev) =>
      prev.filter((item) => !(item.productId === productId && item.size === size)),
    );
  }, []);

  const handleApplyPromo = useCallback(
    (code: string) => {
      if (code.toUpperCase() === BRAND_CONFIG.promoCode.code) {
        setPromoApplied(true);
        showToast(`${BRAND_CONFIG.promoCode.code} applied — ${BRAND_CONFIG.promoCode.discountPercent}% off`);
        return true;
      }
      return false;
    },
    [showToast],
  );

  const handleJoinWaitlist = useCallback(
    (email: string) => {
      try {
        window.localStorage.setItem(WAITLIST_STORAGE_KEY, email);
      } catch {
        // ignore
      }
      setWaitlistJoined(true);
      showToast('Added to Drop 02 early access list');
    },
    [showToast],
  );

  const handleShopFromLightbox = useCallback((productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (product) setSelectedProduct(product);
  }, []);

  const handleOrderConfirmed = useCallback(() => {
    setCart([]);
    setPromoApplied(false);
    setCheckoutOpen(false);
    showToast('Bag cleared — ready for your next drop');
  }, [showToast]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="film-grain min-h-screen overflow-x-clip bg-[#060606] text-[#f4efe6]">
      <AnnouncementBar />

      <Navbar
        cartCount={cartCount}
        currency={currency}
        onToggleCurrency={() => setCurrency((c) => (c === 'INR' ? 'USD' : 'INR'))}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenCart={() => setCartOpen(true)}
        onOpenSizeGuide={() => setSizeGuideOpen(true)}
      />

      <main>
        <Hero
          products={PRODUCTS}
          currency={currency}
          onSelectProduct={setSelectedProduct}
        />

        <div className="bg-[#060606] pt-10">
          <GoldDivider label="METHUX · DROP 01" />
        </div>

        <CollectionSection
          products={PRODUCTS}
          currency={currency}
          onSelectProduct={setSelectedProduct}
          onQuickAdd={(product, size) => handleAddToCart(product, size, 1, false)}
          onJoinWaitlist={handleJoinWaitlist}
          waitlistJoined={waitlistJoined}
        />

        <MotionReelsSection
          products={PRODUCTS}
          currency={currency}
          onSelectProduct={setSelectedProduct}
        />

        <CraftSpotlight
          products={PRODUCTS}
          currency={currency}
          onSelectProduct={setSelectedProduct}
        />

        <LookbookSection
          entries={LOOKBOOK_ENTRIES}
          onOpenLightbox={(idx) => setLightboxIndex(idx)}
        />

        <BrandStorySection />

        <FaqSection onOpenSizeGuide={() => setSizeGuideOpen(true)} />
      </main>

      <Footer
        currency={currency}
        onToggleCurrency={() => setCurrency((c) => (c === 'INR' ? 'USD' : 'INR'))}
        onOpenSizeGuide={() => setSizeGuideOpen(true)}
        onJoinWaitlist={handleJoinWaitlist}
        waitlistJoined={waitlistJoined}
      />

      {/* Interactive Overlays */}
      <ProductModal
        product={selectedProduct}
        currency={currency}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        onOpenSizeGuide={() => setSizeGuideOpen(true)}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        products={PRODUCTS}
        currency={currency}
        promoApplied={promoApplied}
        onApplyPromo={handleApplyPromo}
        onRemovePromo={() => setPromoApplied(false)}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        open={checkoutOpen}
        items={cart}
        products={PRODUCTS}
        currency={currency}
        promoApplied={promoApplied}
        onClose={() => setCheckoutOpen(false)}
        onOrderConfirmed={handleOrderConfirmed}
      />

      <SearchOverlay
        open={searchOpen}
        products={PRODUCTS}
        currency={currency}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={setSelectedProduct}
      />

      <LightboxModal
        entries={LOOKBOOK_ENTRIES}
        activeIndex={lightboxIndex}
        onChangeIndex={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onShopProduct={handleShopFromLightbox}
      />

      <SizeGuideModal open={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} />

      <Toast message={toastMessage} />
    </div>
  );
}
