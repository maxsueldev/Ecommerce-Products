import { useContext, useEffect, useRef, useState } from "react";
import { CartContext } from "../../context/Cart";
import { ProductsContext } from "../../context/Products";
import { useNavigate } from "react-router-dom";
import { searchCep } from "../../utils";
import Container from "../../components/Container";
import { FaLock } from "react-icons/fa6";
import { FaRegCreditCard } from "react-icons/fa";
import { MdQrCode2 } from "react-icons/md";
import { GrNotes } from "react-icons/gr";

type FieldErrors = Partial<
  Record<"nomeCompleto" | "cep" | "logradouro" | "cidade" | "estado", string>
>;

// Validação de nome completo
const getNomeCompletoError = (value: string): string => {
  const parts = value.trim().split(/\s+/).filter(Boolean);

  if (parts.length === 0) {
    return "O nome completo é obrigatório";
  }

  if (parts.length < 2) {
    return "Informe nome e sobrenome";
  }

  return "";
};

// Validação de CEP
const getCepError = (value: string): string => {
  if (value.replace(/\D/g, "").length !== 8) {
    return "Informe um CEP válido";
  }

  return "";
};

// Validação genérica de campos obrigatórios
const getRequiredError = (value: string, fieldName: string): string => {
  if (!value.trim()) {
    return `${fieldName} é obrigatório`;
  }

  return "";
};

const Checkout = () => {
  const { cart, finalizePurchase } = useContext(CartContext);
  const { setProducts, isReady, formattedPrice } = useContext(ProductsContext);

  const [pendingFinalize, setPendingFinalize] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});

  const [nomeCompleto, setNomeCompleto] = useState("");
  const [cep, setCep] = useState("");
  const [logradouro, setLogradouro] = useState("");
  const [cidade, setCidade] = useState("");
  const [estado, setEstado] = useState("");

  const purchaseFinalized = useRef(false);

  type PaymentMode = "Cartão" | "Pix" | "Boleto";

  const [paymentState, setPaymentState] = useState<PaymentMode>("Cartão");

  const [isSearchingCep, setIsSearchingCep] = useState(false);

  const paymentModes = [
    { name: "Cartão", icon: <FaRegCreditCard size={16} /> },
    { name: "Pix", icon: <MdQrCode2 size={16} /> },
    { name: "Boleto", icon: <GrNotes size={16} /> },
  ] as const;

  const navigate = useNavigate();

  const frete = 19.9;

  // Finalização da compra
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

  // Validação completa do formulário
  const validateForm = (): boolean => {
    const nextErrors: FieldErrors = {};

    const nomeError = getNomeCompletoError(nomeCompleto);
    const cepError = getCepError(cep);
    const logradouroError = getRequiredError(logradouro, "O endereço");
    const cidadeError = getRequiredError(cidade, "A cidade");
    const estadoError = getRequiredError(estado, "O estado");

    if (nomeError) nextErrors.nomeCompleto = nomeError;
    if (cepError) nextErrors.cep = cepError;
    if (logradouroError) nextErrors.logradouro = logradouroError;
    if (cidadeError) nextErrors.cidade = cidadeError;
    if (estadoError) nextErrors.estado = estadoError;

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  };

  // Buscar endereço pelo CEP
  const handleSearchCep = async (cepValue: string) => {
    const cepError = getCepError(cepValue);

    if (cepError) {
      setErrors((prev) => ({
        ...prev,
        cep: cepError,
      }));
      return;
    }

    setIsSearchingCep(true);

    try {
      const data = await searchCep(cepValue);

      if (!data || data.erro) {
        setErrors((prev) => ({
          ...prev,
          cep: "Não foi possível encontrar o CEP",
        }));
        return;
      }

      setLogradouro(data.logradouro || "");
      setCidade(data.localidade || "");
      setEstado(data.uf || "");

      setErrors((prev) => ({
        ...prev,
        cep: undefined,
        logradouro: undefined,
        cidade: undefined,
        estado: undefined,
      }));
    } catch (error) {
      console.error("Erro ao consultar CEP:", error);

      setErrors((prev) => ({
        ...prev,
        cep: "Erro ao consultar CEP. Tente novamente.",
      }));
    } finally {
      setIsSearchingCep(false);
    }
  };

  // Confirmar compra
  const handleFinalizePurchase = () => {
    if (!validateForm()) return;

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
                {/* Nome completo */}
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
                    value={nomeCompleto}
                    onChange={(e) => {
                      const value = e.target.value;

                      setNomeCompleto(value);

                      setErrors((prev) => ({
                        ...prev,
                        nomeCompleto: getNomeCompletoError(value) || undefined,
                      }));
                    }}
                    aria-invalid={!!errors.nomeCompleto}
                    aria-describedby={
                      errors.nomeCompleto ? "nomeCompleto-error" : undefined
                    }
                    className="px-2 w-full block border border-outlinevariant rounded-md"
                  />

                  {errors.nomeCompleto && (
                    <p
                      id="nomeCompleto-error"
                      role="alert"
                      className="text-error text-sm"
                    >
                      {errors.nomeCompleto}
                    </p>
                  )}
                </div>

                {/* CEP */}
                <div className="my-2">
                  <label
                    htmlFor="cep"
                    className="font-semibold text-xs lg:text-sm"
                  >
                    CEP
                  </label>

                  <div className="flex gap-2 items-center">
                    <div className="w-[85%] md:w-[70%]">
                      <input
                        type="text"
                        inputMode="numeric"
                        id="cep"
                        value={cep}
                        onChange={(e) => {
                          const value = e.target.value
                            .replace(/\D/g, "")
                            .slice(0, 8);
                          setCep(value);

                          setErrors((prev) => ({
                            ...prev,
                            cep: getCepError(value) || undefined,
                          }));
                        }}
                        aria-invalid={!!errors.cep}
                        aria-describedby={errors.cep ? "cep-error" : undefined}
                        placeholder="00000-000"
                        maxLength={8}
                        className="px-2 w-full block border border-outlinevariant rounded-md"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => handleSearchCep(cep)}
                      disabled={isSearchingCep}
                      className="p-0.5 w-[15%] md:w-[30%] text-sm border border-outlinevariant rounded-md cursor-pointer disabled:opacity-60 disabled:cursor-wait"
                    >
                      {isSearchingCep ? "Buscando..." : "Buscar CEP"}
                    </button>
                  </div>

                  {errors.cep && (
                    <p
                      id="cep-error"
                      role="alert"
                      className="text-error text-sm"
                    >
                      {errors.cep}
                    </p>
                  )}
                </div>

                {/* Endereço */}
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
                    value={logradouro}
                    onChange={(e) => {
                      const value = e.target.value;

                      setLogradouro(value);

                      setErrors((prev) => ({
                        ...prev,
                        logradouro:
                          getRequiredError(value, "O endereço") || undefined,
                      }));
                    }}
                    aria-invalid={!!errors.logradouro}
                    className="px-2 w-full block border border-outlinevariant rounded-md"
                  />

                  {errors.logradouro && (
                    <p role="alert" className="text-error text-sm">
                      {errors.logradouro}
                    </p>
                  )}
                </div>

                {/* Cidade e estado */}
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
                      value={cidade}
                      onChange={(e) => {
                        const value = e.target.value;

                        setCidade(value);

                        setErrors((prev) => ({
                          ...prev,
                          cidade:
                            getRequiredError(value, "A cidade") || undefined,
                        }));
                      }}
                      aria-invalid={!!errors.cidade}
                      className="px-2 w-full block border border-outlinevariant rounded-md"
                    />

                    {errors.cidade && (
                      <p role="alert" className="text-error text-sm">
                        {errors.cidade}
                      </p>
                    )}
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
                      value={estado}
                      onChange={(e) => {
                        const value = e.target.value;

                        setEstado(value);

                        setErrors((prev) => ({
                          ...prev,
                          estado:
                            getRequiredError(value, "O estado") || undefined,
                        }));
                      }}
                      aria-invalid={!!errors.estado}
                      className="px-2 w-full block border border-outlinevariant rounded-md"
                    />

                    {errors.estado && (
                      <p role="alert" className="text-error text-sm">
                        {errors.estado}
                      </p>
                    )}
                  </div>
                </div>
              </form>
            </div>

            {/* Forma de pagamento */}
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

          {/* Resumo do pedido */}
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
