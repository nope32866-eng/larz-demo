"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import {
  CartItem,
  DemoUser,
  Order,
  Address,
  DeliveryOption,
  PaymentMethod,
} from "@/types/store";
import { getEstimatedDeliveryDate } from "@/lib/format";

interface StoreContextValue {
  hydrated: boolean;
  cart: CartItem[];
  cartCount: number;
  subtotal: number;
  discountAmount: number;
  couponCode: string | null;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (item: CartItem) => void;
  removeFromCart: (productId: string, size: string, colour: string) => void;
  updateQuantity: (
    productId: string,
    size: string,
    colour: string,
    quantity: number
  ) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  user: DemoUser | null;
  login: (email: string, name?: string) => void;
  logout: () => void;
  orders: Order[];
  placeOrder: (params: {
    address: Address;
    deliveryOption: DeliveryOption;
    paymentMethod: PaymentMethod;
  }) => Order;
  getOrderById: (id: string) => Order | undefined;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const STORAGE_KEYS = {
  CART: "larz_cart_v1",
  WISHLIST: "larz_wishlist_v1",
  COUPON: "larz_coupon_v1",
  USER: "larz_user_v1",
  ORDERS: "larz_orders_v1",
};

const SEED_ORDERS: Order[] = [
  {
    id: "LRZ-2027-1042",
    createdAt: "2026-12-26T10:15:00.000Z",
    userEmail: "aisha.khan@example.com",
    items: [
      {
        productId: "larz-leh-01",
        slug: "royal-magenta-zari-bridal-lehenga",
        name: "Royal Magenta & Gold Zari Bridal Lehenga",
        image: "/images/cat-lehengas.jpg",
        price: 14999,
        originalPrice: 19999,
        size: "M",
        colour: "Royal Magenta",
        quantity: 1,
      },
    ],
    address: {
      fullName: "Aisha Khan",
      phone: "9876543210",
      email: "aisha.khan@example.com",
      street: "42 Banjara Hills Road No. 12",
      city: "Hyderabad",
      state: "Telangana",
      pincode: "500034",
    },
    deliveryOption: "express",
    paymentMethod: "upi",
    subtotal: 14999,
    discountAmount: 1500,
    couponCode: "LARZ10",
    shippingFee: 0,
    total: 13499,
    status: "Shipped",
    estimatedDelivery: "Fri, 2 Jan 2027",
  },
  {
    id: "LRZ-2027-1018",
    createdAt: "2026-12-20T14:30:00.000Z",
    userEmail: "meera.sharma@example.com",
    items: [
      {
        productId: "larz-krt-01",
        slug: "jaipur-mustard-maroon-block-kurti",
        name: "Jaipur Mustard & Maroon Block-Printed Kurti",
        image: "/images/cat-kurtis.jpg",
        price: 1899,
        originalPrice: 2499,
        size: "L",
        colour: "Mustard Gold",
        quantity: 1,
      },
      {
        productId: "larz-pal-01",
        slug: "ivory-pleated-wide-leg-palazzo",
        name: "Ivory Pleated Wide-Leg Cotton Palazzo",
        image: "/images/placeholders/larz-pal-01.svg",
        price: 1299,
        originalPrice: 1699,
        size: "L",
        colour: "Ivory",
        quantity: 1,
      },
    ],
    address: {
      fullName: "Meera Sharma",
      phone: "9820112233",
      email: "meera.sharma@example.com",
      street: "18 Linking Road, Bandra West",
      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400050",
    },
    deliveryOption: "standard",
    paymentMethod: "cod",
    subtotal: 3198,
    discountAmount: 0,
    shippingFee: 0,
    total: 3198,
    status: "Delivered",
    estimatedDelivery: "Mon, 28 Dec 2026",
  },
];

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [couponCode, setCouponCode] = useState<string | null>(null);
  const [user, setUser] = useState<DemoUser | null>(null);
  const [orders, setOrders] = useState<Order[]>(SEED_ORDERS);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    queueMicrotask(() => {
      try {
        const savedCart = localStorage.getItem(STORAGE_KEYS.CART);
        if (savedCart) setCart(JSON.parse(savedCart));

        const savedWishlist = localStorage.getItem(STORAGE_KEYS.WISHLIST);
        if (savedWishlist) setWishlist(JSON.parse(savedWishlist));

        const savedCoupon = localStorage.getItem(STORAGE_KEYS.COUPON);
        if (savedCoupon) setCouponCode(savedCoupon);

        const savedUser = localStorage.getItem(STORAGE_KEYS.USER);
        if (savedUser) setUser(JSON.parse(savedUser));

        const savedOrders = localStorage.getItem(STORAGE_KEYS.ORDERS);
        if (savedOrders) {
          const parsed = JSON.parse(savedOrders);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setOrders(parsed);
          }
        } else {
          localStorage.setItem(
            STORAGE_KEYS.ORDERS,
            JSON.stringify(SEED_ORDERS)
          );
        }
      } catch {
        // Ignore storage errors in restricted environments
      }
      setHydrated(true);
    });
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch {}
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
    } catch {}
  }, [wishlist, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      if (couponCode) {
        localStorage.setItem(STORAGE_KEYS.COUPON, couponCode);
      } else {
        localStorage.removeItem(STORAGE_KEYS.COUPON);
      }
    } catch {}
  }, [couponCode, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      if (user) {
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
      } else {
        localStorage.removeItem(STORAGE_KEYS.USER);
      }
    } catch {}
  }, [user, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    } catch {}
  }, [orders, hydrated]);

  const addToCart = useCallback((item: CartItem) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (c) =>
          c.productId === item.productId &&
          c.size === item.size &&
          c.colour === item.colour
      );
      if (idx > -1) {
        const next = [...prev];
        next[idx] = {
          ...next[idx],
          quantity: next[idx].quantity + item.quantity,
        };
        return next;
      }
      return [...prev, item];
    });
    setIsCartOpen(true);
  }, []);

  const removeFromCart = useCallback(
    (productId: string, size: string, colour: string) => {
      setCart((prev) =>
        prev.filter(
          (c) =>
            !(
              c.productId === productId &&
              c.size === size &&
              c.colour === colour
            )
        )
      );
    },
    []
  );

  const updateQuantity = useCallback(
    (productId: string, size: string, colour: string, quantity: number) => {
      if (quantity <= 0) {
        removeFromCart(productId, size, colour);
        return;
      }
      setCart((prev) =>
        prev.map((c) =>
          c.productId === productId && c.size === size && c.colour === colour
            ? { ...c, quantity }
            : c
        )
      );
    },
    [removeFromCart]
  );

  const clearCart = useCallback(() => {
    setCart([]);
    setCouponCode(null);
  }, []);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountAmount =
    couponCode === "LARZ10" ? Math.round(subtotal * 0.1) : 0;

  const applyCoupon = useCallback((code: string) => {
    const normalized = code.trim().toUpperCase();
    if (normalized === "LARZ10") {
      setCouponCode("LARZ10");
      return { ok: true, message: "LARZ10 applied — 10% off your bag!" };
    }
    return {
      ok: false,
      message: "Invalid code. Try LARZ10 for 10% off.",
    };
  }, []);

  const removeCoupon = useCallback(() => {
    setCouponCode(null);
  }, []);

  const toggleWishlist = useCallback((productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  }, []);

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const login = useCallback((email: string, name?: string) => {
    const cleanEmail = email.trim().toLowerCase();
    const displayName =
      name?.trim() ||
      cleanEmail
        .split("@")[0]
        .replace(/[._-]/g, " ")
        .replace(/\b\w/g, (l) => l.toUpperCase());
    setUser({ email: cleanEmail, name: displayName });
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const placeOrder = useCallback(
    ({
      address,
      deliveryOption,
      paymentMethod,
    }: {
      address: Address;
      deliveryOption: DeliveryOption;
      paymentMethod: PaymentMethod;
    }) => {
      const shippingFee =
        deliveryOption === "express" ? 199 : subtotal >= 1999 ? 0 : 99;
      const total = Math.max(0, subtotal - discountAmount + shippingFee);
      const id = `LRZ-2027-${Math.floor(1000 + Math.random() * 9000)}`;
      const newOrder: Order = {
        id,
        createdAt: new Date().toISOString(),
        userEmail: user?.email || address.email,
        items: [...cart],
        address,
        deliveryOption,
        paymentMethod,
        subtotal,
        discountAmount,
        couponCode: couponCode || undefined,
        shippingFee,
        total,
        status: "Confirmed",
        estimatedDelivery: getEstimatedDeliveryDate(deliveryOption),
      };
      setOrders((prev) => [newOrder, ...prev]);
      clearCart();
      return newOrder;
    },
    [cart, clearCart, couponCode, discountAmount, subtotal, user]
  );

  const getOrderById = useCallback(
    (id: string) =>
      orders.find((o) => o.id.toLowerCase() === id.trim().toLowerCase()),
    [orders]
  );

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        hydrated,
        cart,
        cartCount,
        subtotal,
        discountAmount,
        couponCode,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        applyCoupon,
        removeCoupon,
        wishlist,
        toggleWishlist,
        isWishlisted,
        user,
        login,
        logout,
        orders,
        placeOrder,
        getOrderById,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
