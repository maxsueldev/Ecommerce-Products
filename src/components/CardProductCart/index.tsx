import { useContext } from "react";
import IProduct from "../../interfaces/IProduct";
import { FaRegTrashAlt } from "react-icons/fa";
import { ProductsContext } from "../../context/Products";
import { FaMinus } from "react-icons/fa6";
import { FaPlus } from "react-icons/fa6";
import { CartContext } from "../../context/Cart";

const CardProductCart = (product: IProduct) => {
  const { formattedPrice } = useContext(ProductsContext);
  const { increaseQuantity, decreaseQuantity, removeProductToCart } =
    useContext(CartContext);

  return (
    <div className="p-4 lg:p-6 bg-surfacecontainerlowest border border-outlinevariant rounded-xl">
      <div className="flex justify-between gap-4">
        <div className="flex gap-2 lg:gap-4">
          <img
            src={product.imgUrl}
            alt=""
            className="w-16 lg:w-26 rounded-xl"
          />

          <div>
            <p className="text-primary font-semibold text-base lg:text-lg leading-6">
              {product.name}
            </p>
            <p className="text-outline text-xs lg:text-sm">
              {formattedPrice(product.price)} cada
            </p>
          </div>
        </div>

        <FaRegTrashAlt
          onClick={() => removeProductToCart(product)}
          className="cursor-pointer lg:text-lg"
        />
      </div>

      <hr className="my-4 lg:my-6 text-outlinevariant" />

      <div className="flex justify-between items-center">
        <div className="py-2 px-3 flex items-center gap-5 text-sm rounded-md text-primary border border-outlinevariant">
          <FaMinus
            onClick={() => decreaseQuantity(product)}
            className="cursor-pointer"
          />

          {product.qtd}
          <FaPlus
            onClick={() => increaseQuantity(product)}
            className="cursor-pointer"
          />
        </div>
        <p className="text-primary text-base lg:text-lg font-semibold">
          {formattedPrice(product.qtd * product.price)}
        </p>
      </div>
    </div>
  );
};

export default CardProductCart;
