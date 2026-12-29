import { useContext } from "react";
import IProduct from "../../interfaces/IProduct";
import { ProductsContext } from "../../context/Products";

interface ICardProductsProps {
  product: IProduct;
  addProductToCart: (product: IProduct) => void;
}

const CardProduct = ({ product, addProductToCart }: ICardProductsProps) => {
  const hasStock = product.amount > 0;

  const { formattedPrice } = useContext(ProductsContext);

  return (
    <div className="border border-outlinevariant rounded-xl font-semibold flex flex-col">
      <div className="relative p-2 h-40 md:h-80 lg:h-50 rounded-t-xl shrink-0">
        <div
          style={{ backgroundImage: `url(${product.imgUrl})` }}
          className={`absolute inset-0 bg-cover bg-center bg-no-repeat rounded-t-xl ${!hasStock ? "opacity-40" : ""}`}
        />
        {!hasStock && (
          <div className="relative z-10 px-2 py-0.5 bg-red-200 w-fit rounded-xl">
            <p className="text-xs text-error">Indisponível</p>
          </div>
        )}
      </div>
      <div
        className={`p-3 flex flex-col flex-1 ${hasStock ? "text-primary" : "text-outline"}`}
      >
        <div className="mb-4">
          <p className="hidden md:inline text-sm text-outline">
            {product.category}
          </p>
          <p className="text-sm md:text-base font-semibold">{product.name}</p>
          <p className="hidden md:inline text-xs leading-relaxed text-outline">
            {product.description}
          </p>
          <p className="mt-1 text-base md:text-lg">
            {formattedPrice(product.price)}
          </p>
        </div>
        <button
          onClick={() => addProductToCart(product)}
          className={`py-3 text-xs w-full rounded-md mt-auto ${hasStock ? "bg-primary text-surfacecontainerlowest cursor-pointer" : "bg-surfacevariant text-outline"}`}
          disabled={!hasStock}
        >
          Adicionar
        </button>
      </div>
    </div>
  );
};

export default CardProduct;
