import { Link } from "react-router-dom";
import { CartContext } from "../../context/Cart";
import { useContext } from "react";
import { HiOutlineShoppingBag } from "react-icons/hi";
import { MdOutlineShoppingCart } from "react-icons/md";
import Container from "../Container";

export default function Navbar() {
  const { cart } = useContext(CartContext);

  return (
    <div className="py-3 bg-surfacecontainerlowest border-b-2 border-outlinevariant text-primary">
      <Container>
        <div className="flex justify-between">
          <Link to="/">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-primary rounded-md">
                <HiOutlineShoppingBag
                  color="#ffffff"
                  strokeWidth={2}
                  size={20}
                />
              </div>
              <p className="font-radioCanada font-semibold">
                Ecommerce Products
              </p>
            </div>
          </Link>

          <Link
            to="/carrinho"
            className="flex gap-2 justify-center cursor-pointer"
          >
            {cart.qtd_total > 0 && (
              <span className="absolute top-1.5 right-2.5 size-5 bg-secondary rounded-full flex justify-center items-center text-xs text-surfacecontainerlowest">
                {cart.qtd_total}
              </span>
            )}
            <div className="p-2 border border-outlinevariant rounded-md">
              <MdOutlineShoppingCart color="#003441" size={20} />
            </div>
          </Link>
        </div>
      </Container>
    </div>
  );
}
