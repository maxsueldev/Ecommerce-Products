import React, { createContext, useEffect, useState } from "react";
import ICart, { ICartProduct } from "../interfaces/ICart";
import IProduct from "../interfaces/IProduct";

interface ICartContext {
  cart: ICart;
  setCart: React.Dispatch<React.SetStateAction<ICart>>;
  addProductToCart: (product: IProduct) => void;
  increaseQuantity: (product: ICartProduct) => void;
  decreaseQuantity: (product: ICartProduct) => void;
  removeProductToCart: (product: ICartProduct) => void;
  finalizePurchase: () => void;
}

const CartContext = createContext<ICartContext>({
  cart: {
    products: [],
    qtd_total: 0,
    price_total: 0,
  },
  setCart: () => {},
  addProductToCart: () => {},
  increaseQuantity: () => {},
  decreaseQuantity: () => {},
  removeProductToCart: () => {},
  finalizePurchase: () => {},
});

CartContext.displayName = "cart";

const CartProvider = ({ children }: React.PropsWithChildren) => {
  const [cart, setCart] = useState<ICart>(() => {
    const savedCart = localStorage.getItem("cart");

    return savedCart
      ? JSON.parse(savedCart)
      : {
          products: [],
          qtd_total: 0,
          price_total: 0,
        };
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addProductToCart = (product: IProduct) => {
    if (product.amount <= 0) return;

    const existeProduto = cart.products.some((prod) => prod.id === product.id);
    const updateProducts = existeProduto
      ? cart.products.map((prod) =>
          prod.id === product.id ? { ...prod, qtd: prod.qtd + 1 } : prod,
        )
      : [...cart.products, { ...product, qtd: 1 }];

    const updateQtdTotal = cart.qtd_total + 1;
    const updatePriceTotal = cart.price_total + product.price;

    setCart({
      products: updateProducts,
      qtd_total: updateQtdTotal,
      price_total: updatePriceTotal,
    });
  };

  const increaseQuantity = (product: ICartProduct) => {
    if (product.qtd >= product.amount) return;

    const updateProducts = cart.products.map((prod) =>
      prod.id === product.id ? { ...prod, qtd: prod.qtd + 1 } : prod,
    );
    const updateQtdTotal = cart.qtd_total + 1;
    const updatePriceTotal = cart.price_total + product.price;

    setCart({
      products: updateProducts,
      qtd_total: updateQtdTotal,
      price_total: updatePriceTotal,
    });
  };

  const decreaseQuantity = (product: ICartProduct) => {
    let updateProducts;

    if (product.qtd === 1) {
      updateProducts = cart.products.filter((prod) => prod.id !== product.id);
    } else {
      updateProducts = cart.products.map((prod) =>
        prod.id === product.id ? { ...prod, qtd: prod.qtd - 1 } : prod,
      );
    }

    const updateQtdTotal = cart.qtd_total - 1;
    const updatePriceTotal = cart.price_total - product.price;

    setCart({
      products: updateProducts,
      qtd_total: updateQtdTotal,
      price_total: updatePriceTotal,
    });
  };

  const removeProductToCart = (product: IProduct) => {
    let updateProducts;

    updateProducts = cart.products.filter((prod) => prod.id !== product.id);

    const updateQtdTotal = cart.qtd_total - product.qtd;
    const updatePriceTotal = cart.price_total - product.price * product.qtd;

    setCart({
      products: updateProducts,
      qtd_total: updateQtdTotal,
      price_total: updatePriceTotal,
    });
  };

  const finalizePurchase = () => {
    setCart({
      products: [],
      qtd_total: 0,
      price_total: 0,
    });
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        setCart,
        addProductToCart,
        increaseQuantity,
        decreaseQuantity,
        removeProductToCart,
        finalizePurchase,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export { CartContext, CartProvider };
