import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { CartContext } from "../../context/Cart";
import { useContext } from "react";
import { HiOutlineShoppingBag } from "react-icons/hi";
import { MdOutlineShoppingCart } from "react-icons/md";
import Container from "../Container";

export default function Navbar() {
  const { cart } = useContext(CartContext);
  const location = useLocation();

  return (
    <div className="py-3 bg-surfacecontainerlowest border-b-2 border-outlinevariant text-primary">
      <Container>
        <div className="flex justify-between items-center">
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

          <ul className="hidden md:flex justify-center items-center gap-4 text-sm font-semibold">
            <li
              className={`p-1.5 ${location.pathname === "/" ? "border-b-2 border-red" : ""}`}
            >
              <Link to="/">
                <p>Catálogo</p>
              </Link>
            </li>
            <li
              className={`p-1.5 ${location.pathname === "/cart" ? "border-b-2 border-red" : ""}`}
            >
              <Link to="/cart">
                <p>Meu carrinho</p>
              </Link>
            </li>
            <li
              className={`p-1.5 ${location.pathname === "/checkout" ? "border-b-2 border-red" : ""}`}
            >
              <Link to="/checkout">
                <p>Checkout</p>
              </Link>
            </li>
          </ul>

          <Link to="/cart" className="flex gap-2 justify-center cursor-pointer">
            {cart.qtd_total > 0 && (
              <span className="absolute top-1.5 right-2.5 md:right-8 lg:right-12 size-5 bg-secondary rounded-full flex justify-center items-center text-xs text-surfacecontainerlowest">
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
