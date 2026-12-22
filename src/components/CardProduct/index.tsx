import IProduct from "../../interfaces/IProduct";

interface ICardProductsProps {
  product: IProduct;
  addProductToCart: (product: IProduct) => void;
}

const CardProduct = ({ product, addProductToCart }: ICardProductsProps) => {
  const formattedPrice = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(product.price);

  return (
    <div className="border border-outlinevariant rounded-xl font-semibold flex flex-col">
      <div
        style={{ backgroundImage: `url(${product.imgUrl})` }}
        className="bg-cover bg-center bg-no-repeat h-40 rounded-t-xl shrink-0"
      ></div>
      <div className="p-3 text-primary flex flex-col flex-1">
        <div className="mb-4">
          <p className="text-sm">{product.name}</p>
          <p className="mt-1 text-base">{formattedPrice}</p>
        </div>
        <button
          onClick={() => addProductToCart(product)}
          className="py-3 text-xs w-full text-surfacecontainerlowest bg-primary rounded-md mt-auto cursor-pointer"
        >
          Adicionar
        </button>
      </div>
    </div>
  );
};

export default CardProduct;
