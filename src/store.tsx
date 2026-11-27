import {
    createContext,
    useContext,
    useEffect,
    useMemo,
    useState,
    type ReactNode,
} from "react";
import { allProducts, type Product } from "./data";
type CartItem = { id: string; size: string; quantity: number };
type Store = {
    cart: CartItem[];
    favorites: string[];
    add: (id: string, size: string) => void;
    change: (id: string, size: string, n: number) => void;
    toggleFavorite: (id: string) => void;
    cartCount: number;
};
const StoreContext = createContext<Store | null>(null);
const read = <T,>(key: string, fallback: T): T => {
    try {
        const raw = localStorage.getItem(key);
        return raw ? (JSON.parse(raw) as T) : fallback;
    } catch {
        return fallback;
    }
};
export function StoreProvider({ children }: { children: ReactNode }) {
    const [cart, setCart] = useState<CartItem[]>(() => read("korua-cart", []));
    const [favorites, setFavorites] = useState<string[]>(() =>
        read("korua-favorites", []),
    );
    useEffect(() => {
        localStorage.setItem("korua-cart", JSON.stringify(cart));
    }, [cart]);
    useEffect(() => {
        localStorage.setItem("korua-favorites", JSON.stringify(favorites));
    }, [favorites]);
    const value = useMemo<Store>(
        () => ({
            cart,
            favorites,
            add: (id, size) =>
                setCart((prev) => {
                    const old = prev.find(
                        (x) => x.id === id && x.size === size,
                    );
                    return old
                        ? prev.map((x) =>
                              x === old
                                  ? { ...x, quantity: x.quantity + 1 }
                                  : x,
                          )
                        : [...prev, { id, size, quantity: 1 }];
                }),
            change: (id, size, n) =>
                setCart((prev) =>
                    prev
                        .map((x) =>
                            x.id === id && x.size === size
                                ? { ...x, quantity: n }
                                : x,
                        )
                        .filter((x) => x.quantity > 0),
                ),
            toggleFavorite: (id) =>
                setFavorites((prev) =>
                    prev.includes(id)
                        ? prev.filter((x) => x !== id)
                        : [...prev, id],
                ),
            cartCount: cart.reduce((sum, item) => sum + item.quantity, 0),
        }),
        [cart, favorites],
    );
    return (
        <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
    );
}
// eslint-disable-next-line react-refresh/only-export-components
export function useStore() {
    const value = useContext(StoreContext);
    if (!value) throw new Error("StoreProvider is missing");
    return value;
}
// eslint-disable-next-line react-refresh/only-export-components
export function productById(id: string): Product | undefined {
    return allProducts.find((p) => p.id === id);
}
