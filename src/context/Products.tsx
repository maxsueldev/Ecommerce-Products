import React, { createContext, ReactNode, useEffect, useState } from "react";
import IProduct from "../interfaces/IProduct";

interface IProductsContext {
  products: IProduct[];
  setProducts: React.Dispatch<React.SetStateAction<IProduct[]>>;
}

const ProductsContext = createContext<IProductsContext>({
  products: [],
  setProducts: () => {},
});

ProductsContext.displayName = "products";

const ProductsProvider = ({ children }: { children: ReactNode }) => {
  const [products, setProducts] = useState<IProduct[]>([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    try {
      const response = await fetch("/data/products.json");

      if (!response.ok) {
        throw new Error(`Erro ao buscar produtos: ${response.status}`);
      }

      const data = await response.json();
      setProducts(data.products);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <ProductsContext.Provider value={{ products, setProducts }}>
      {children}
    </ProductsContext.Provider>
  );
};

export { ProductsContext, ProductsProvider };
