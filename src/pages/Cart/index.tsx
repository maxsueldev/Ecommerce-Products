import { useContext } from "react";
import { CartContext } from "../../context/Cart";
import { ProductsContext } from "../../context/Products";
import { Link } from "react-router-dom";
import Container from "../../components/Container";
import CardProductCart from "../../components/CardProductCart";

export default function Cart() {
  const { cart } = useContext(CartContext);
  const { formattedPrice } = useContext(ProductsContext);

  const frete = 19.9;

  if (cart.products.length === 0) {
    return (
      <div className="w-full text-center text-error text-xl mt-[40px]">
        <Container>
          <p>Seu carrinho está vazio</p>
          <Link to="/">
            <button className="py-2 px-3 mt-2 bg-surfacecontainerlowest text-primary text-sm font-semibold border border-outlinevariant rounded-md">
              Continuar comprando
            </button>
          </Link>
        </Container>
      </div>
    );
  }

  return (
    <main className="py-6 md:py-10">
      <Container>
        <div className="mb-5 flex items-center gap-2">
          <h1 className="font-radioCanada text-primary font-bold text-2xl md:text-3xl">
            Meu carrinho
          </h1>
          <p className="text-xs lg:text-sm text-outline">
            ({cart.qtd_total} itens)
          </p>
        </div>

        <div className="md:flex md:items-start md:gap-6">
          <ul className="flex flex-col gap-3 lg:gap-5 md:w-full">
            {cart.products.map((product) => (
              <li key={product.id}>
                <CardProductCart {...product} />
              </li>
            ))}
          </ul>

          <div className="mt-4 md:mt-0 p-4 lg:p-6 md:w-[60%] bg-surfacecontainerlowest border border-outlinevariant rounded-xl text-primary">
            <p className="font-radioCanada text-lg lg:text-xl font-semibold">
              Resumo do pedido
            </p>

            <hr className="my-3 text-outlinevariant " />

            <div className="flex justify-between">
              <p className="text-outline text-sm lg:text-base">Subtotal</p>
              <p className="font-semibold text-sm lg:text-base">
                {formattedPrice(cart.price_total)}
              </p>
            </div>

            <div className="flex justify-between">
              <p className="text-outline text-sm lg:text-base">Frete</p>
              <p className="font-semibold text-sm lg:text-base">
                {formattedPrice(frete)}
              </p>
            </div>

            <hr className="my-3 text-outlinevariant" />

            <div className="mb-4 flex justify-between items-center gap-4">
              <p className="text-base lg:text-lg font-semibold">Total</p>
              <p className="font-radioCanada font-semibold text-2xl lg:text-3xl">
                {formattedPrice(cart.price_total + frete)}
              </p>
            </div>

            <Link to="/checkout">
              <button className="py-2 mb-2 block w-full bg-primary text-surfacecontainerlowest rounded-md text-sm lg:text-base font-semibold cursor-pointer">
                Finalizar compra
              </button>
            </Link>
            <Link to="/">
              <button className="py-2 block w-full bg-surfacecontainerlowest rounded-md text-sm lg:text-base font-semibold border border-outlinevariant cursor-pointer">
                Continuar comprando
              </button>
            </Link>
          </div>
        </div>
      </Container>
    </main>
  );
}
