import { useContext, useEffect, useRef, useState } from "react";
import Container from "../../components/Container";
import { FaLock } from "react-icons/fa6";
import { CartContext } from "../../context/Cart";
import { ProductsContext } from "../../context/Products";
import { useNavigate } from "react-router-dom";
import { FaRegCreditCard } from "react-icons/fa";
import { MdQrCode2 } from "react-icons/md";
import { GrNotes } from "react-icons/gr";

const Checkout = () => {
  const { cart, finalizePurchase } = useContext(CartContext);
  const { setProducts, isReady, formattedPrice } = useContext(ProductsContext);
  const [pendingFinalize, setPendingFinalize] = useState(false);
  const purchaseFinalized = useRef(false);

  type paymentMode = "Cartão" | "Pix" | "Boleto";

  const [paymentState, setPaymentState] = useState<paymentMode>("Cartão");

  const paymentModes = [
    { name: "Cartão", icon: <FaRegCreditCard size={16} /> },
    { name: "Pix", icon: <MdQrCode2 size={16} /> },
    { name: "Boleto", icon: <GrNotes size={16} /> },
  ] as const;

  const navigate = useNavigate();

  const frete = 19.9;

  useEffect(() => {
    if (isReady && pendingFinalize && !purchaseFinalized.current) {
      purchaseFinalized.current = true;
      setPendingFinalize(false);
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
    }
  }, [
    cart.products,
    finalizePurchase,
    isReady,
    navigate,
    pendingFinalize,
    setProducts,
  ]);

  const handleFinalizePurchase = () => {
    setPendingFinalize(true);
  };

  return (
    <main className="py-6 md:py-10">
      <Container>
        <div className="mb-5 flex items-center justify-between">
          <h1 className="font-radioCanada text-primary font-bold text-2xl md:text-3xl">
            Finalizar compra
          </h1>

          <div className="text-sm text-outline">
            <FaLock />
            <p className="hidden">Checkout seguro</p>
          </div>
        </div>

        <div className="md:flex md:gap-6 md:items-start">
          <div className="md:w-[60%]">
            <div className="mt-4 p-4 lg:p-6 bg-surfacecontainerlowest border border-outlinevariant rounded-xl text-primary">
              <p className="font-radioCanada text-lg lg:text-xl font-semibold">
                Dados de entrega
              </p>
              <form>
                <div className="my-2">
                  <label
                    htmlFor="nomeCompleto"
                    className="font-semibold text-xs lg:text-sm"
                  >
                    Nome completo
                  </label>
                  <input
                    type="text"
                    id="nomeCompleto"
                    className="px-2 w-full block border border-outlinevariant rounded-md"
                  />
                </div>
                <div className="my-2">
                  <label
                    htmlFor="endereco"
                    className="font-semibold text-xs lg:text-sm"
                  >
                    Endereço
                  </label>
                  <input
                    type="text"
                    id="endereco"
                    className="px-2 w-full block border border-outlinevariant rounded-md"
                  />
                </div>
                <div className="my-2 flex gap-2">
                  <div className="w-full">
                    <label
                      htmlFor="cidade"
                      className="font-semibold text-xs lg:text-sm"
                    >
                      Cidade
                    </label>
                    <input
                      type="text"
                      id="cidade"
                      className="px-2 w-full block border border-outlinevariant rounded-md"
                    />
                  </div>
                  <div className="w-[30%]">
                    <label
                      htmlFor="estado"
                      className="font-semibold text-xs lg:text-sm"
                    >
                      Estado
                    </label>
                    <input
                      type="text"
                      id="estado"
                      className="px-2 w-full block border border-outlinevariant rounded-md"
                    />
                  </div>
                </div>
                <div className="my-2">
                  <label
                    htmlFor="cep"
                    className="font-semibold text-xs lg:text-sm"
                  >
                    CEP
                  </label>
                  <input
                    type="text"
                    id="cep"
                    className="px-2 w-full block border border-outlinevariant rounded-md"
                  />
                </div>
              </form>
            </div>

            <div className="mt-4 p-4 lg:p-6 bg-surfacecontainerlowest border border-outlinevariant rounded-xl text-primary">
              <p className="font-radioCanada text-lg lg:text-xl font-semibold">
                Forma de pagamento
              </p>
              <div className="mt-2 flex justify-center items-center text-xs gap-2 font-semibold">
                {paymentModes.map((mode) => (
                  <button
                    key={mode.name}
                    type="button"
                    onClick={() => setPaymentState(mode.name)}
                    className={`py-3 border text-center w-full rounded-lg transition-colors cursor-pointer ${
                      paymentState === mode.name
                        ? "border-primary bg-background text-primary"
                        : "border-outlinevariant text-outline"
                    }`}
                  >
                    <span className="inline-flex flex-col items-center gap-1">
                      {mode.icon}
                      {mode.name}
                    </span>
                  </button>
                ))}
              </div>

              {paymentState === "Cartão" && (
                <div className="py-2 px-3 mt-2 flex justify-between text-xs lg:text-sm font-semibold bg-background border border-primary rounded-lg">
                  <p>•••• 4829</p>
                  <p>3x sem juros</p>
                </div>
              )}
            </div>
          </div>

          <div className="mt-4 p-4 lg:p-6 md:w-[40%] bg-surfacecontainerlowest border border-outlinevariant rounded-xl text-primary">
            <p className="font-radioCanada text-lg lg:text-xl font-semibold">
              Resumo do pedido
            </p>

            <hr className="my-3 lg:my-6 text-outlinevariant" />

            {cart.products.map((product) => (
              <div
                key={product.id}
                className="my-1 flex justify-between text-xs lg:text-sm"
              >
                <p>
                  {product.qtd}x {product.name}
                </p>
                <p className="font-semibold">
                  {formattedPrice(product.price * product.qtd)}
                </p>
              </div>
            ))}

            <hr className="my-3 lg:my-6 text-outlinevariant" />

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

            <hr className="my-3 lg:my-6 text-outlinevariant" />

            <div className="mb-4 flex justify-between items-center gap-4">
              <p className="text-base lg:text-lg font-semibold">Total</p>
              <p className="font-radioCanada font-semibold text-2xl lg:text-3xl">
                {formattedPrice(cart.price_total + frete)}
              </p>
            </div>

            <button
              type="button"
              onClick={handleFinalizePurchase}
              disabled={pendingFinalize}
              className="py-2 block w-full bg-primary text-surfacecontainerlowest rounded-md text-sm lg:text-base font-semibold cursor-pointer disabled:cursor-wait disabled:opacity-70"
            >
              {pendingFinalize
                ? isReady
                  ? "Finalizando..."
                  : "Aguardando dados..."
                : "Confirmar pedido"}
            </button>
          </div>
        </div>
      </Container>
    </main>
  );
};

export default Checkout;
