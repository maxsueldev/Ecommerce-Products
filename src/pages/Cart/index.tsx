import { useContext } from "react";
import { CartContext } from "../../context/Cart";
import { ProductsContext } from "../../context/Products";
// import CardProductCart from "../../components/CardProductCart";
import { formatCurrency } from "../../utils";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const { cart, finalizePurchase } = useContext(CartContext);
  const { setProducts, isReady } = useContext(ProductsContext);
  const navigate = useNavigate();

  const handleFinalizePurchase = () => {
    if (!isReady) return;

    setProducts((products) =>
      products.map((product) => {
        const cartProduct = cart.products.find(
          (item) => item.id === product.id,
        );

        return cartProduct
          ? {
              ...product,
              amount: Math.max(0, product.amount - cartProduct.qtd),
            }
          : product;
      }),
    );
    finalizePurchase();
    navigate("/");
  };

  if (cart.products.length === 0) {
    return (
      <div className="w-full text-center text-red-600 text-[1.4rem] mt-[200px]">
        <p>Seu carrinho está vazio</p>
      </div>
    );
  }

  return (
    <>
      <div>
        <ul className="space-y-8 mt-20">
          {cart.products.map((product) => (
            <li key={product.id}>
              {/* <CardProductCart product={product} /> */}
            </li>
          ))}
        </ul>

        <div className="text-xl text-center my-8">
          <p>Valor total: {formatCurrency(cart.price_total)}</p>
          <button
            onClick={handleFinalizePurchase}
            className={`bg-blue-500 rounded-[4px] p-2 mt-1.5 ${isReady ? "cursor-pointer" : "cursor-not-allowed opacity-50"}`}
            disabled={!isReady}
          >
            {isReady ? "Finalizar compra" : "Verificando estoque..."}
          </button>
        </div>
      </div>
    </>
  );
}
