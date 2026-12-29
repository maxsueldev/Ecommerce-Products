import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { CartContext } from "./Cart";
import IProduct from "../interfaces/IProduct";

const STOCK_STORAGE_KEY = "product-stock";

interface IProductsContext {
  products: IProduct[];
  setProducts: React.Dispatch<React.SetStateAction<IProduct[]>>;
  isReady: boolean;
  formattedPrice: (price: number) => string;
}

const ProductsContext = createContext<IProductsContext>({
  products: [],
  setProducts: () => {},
  isReady: false,
  formattedPrice: () => "",
});

ProductsContext.displayName = "products";

const ProductsProvider = ({ children }: { children: ReactNode }) => {
  const [products, setProducts] = useState<IProduct[]>([]);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const { cart, setCart } = useContext(CartContext);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("/data/products.json");

        if (!response.ok) {
          throw new Error(`Erro ao buscar produtos: ${response.status}`);
        }

        const data = await response.json();
        const savedStock = localStorage.getItem(STOCK_STORAGE_KEY);
        const stockById: Record<string, unknown> = savedStock
          ? JSON.parse(savedStock)
          : {};
        const loadedProducts: IProduct[] = data.products.map(
          (product: IProduct) => {
            const savedAmount = stockById[product.id];

            return {
              ...product,
              amount:
                typeof savedAmount === "number" &&
                Number.isInteger(savedAmount) &&
                savedAmount >= 0
                  ? savedAmount
                  : product.amount,
            };
          },
        );

        setProducts(loadedProducts);
        setHasLoaded(true);
      } catch (error) {
        console.error(error);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    if (!hasLoaded) return;

    const stockById = products.reduce<Record<string, number>>(
      (stock, product) => {
        stock[product.id] = product.amount;
        return stock;
      },
      {},
    );

    localStorage.setItem(STOCK_STORAGE_KEY, JSON.stringify(stockById));
  }, [products, hasLoaded]);

  useEffect(() => {
    if (!hasLoaded) return;

    const synchronizedCartProducts = cart.products.flatMap((cartProduct) => {
      const product = products.find((item) => item.id === cartProduct.id);
      const requestedQuantity = Number.isInteger(cartProduct.qtd)
        ? Math.max(0, cartProduct.qtd)
        : 0;

      if (!product || requestedQuantity === 0) return [];

      const qtd = Math.min(requestedQuantity, product.amount);
      return qtd > 0 ? [{ ...product, qtd }] : [];
    });

    const qtdTotal = synchronizedCartProducts.reduce(
      (total, product) => total + product.qtd,
      0,
    );
    const priceTotal = synchronizedCartProducts.reduce(
      (total, product) => total + product.price * product.qtd,
      0,
    );
    const cartNeedsSync =
      synchronizedCartProducts.length !== cart.products.length ||
      synchronizedCartProducts.some((product, index) => {
        const currentProduct = cart.products[index];
        return (
          product.id !== currentProduct.id ||
          product.qtd !== currentProduct.qtd ||
          product.amount !== currentProduct.amount ||
          product.price !== currentProduct.price
        );
      }) ||
      qtdTotal !== cart.qtd_total ||
      priceTotal !== cart.price_total;

    if (cartNeedsSync) {
      setCart({
        products: synchronizedCartProducts,
        qtd_total: qtdTotal,
        price_total: priceTotal,
      });
    }

    setIsReady(true);
  }, [cart, hasLoaded, products, setCart]);

  const formattedPrice = (price: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(price);
  };

  return (
    <ProductsContext.Provider
      value={{ products, setProducts, isReady, formattedPrice }}
    >
      {children}
    </ProductsContext.Provider>
  );
};

export { ProductsContext, ProductsProvider };
