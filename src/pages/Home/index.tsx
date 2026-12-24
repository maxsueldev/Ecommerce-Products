import { useContext, useState } from "react";
import { ProductsContext } from "../../context/Products";
import Container from "../../components/Container";
import Filter from "../../components/Filter";
import CardProduct from "../../components/CardProduct";
import { CartContext } from "../../context/Cart";
import IProduct from "../../interfaces/IProduct";

export default function Home() {
  const { products } = useContext(ProductsContext);
  const { cart, addProductToCart } = useContext(CartContext);

  const handleAddProduct = (product: IProduct) => {
    if (product.amount <= 0) return;

    addProductToCart(product);
  };

  const filters = [
    "Todos",
    "Áudio",
    "Periféricos",
    "Escritório",
    "Acessórios",
    "Casa",
  ];

  const [filterSelected, setFilterSelected] = useState("Todos");
  const [searchProducts, setSearchProducts] = useState("");

  const searchTerm = searchProducts.trim().toLowerCase();

  const filteredProducts = products.filter(
    (product) =>
      (filterSelected === "Todos" || product.category === filterSelected) &&
      product.name.toLowerCase().includes(searchTerm),
  );

  return (
    <main className="py-6 md:py-10">
      <Container>
        <h1 className="font-radioCanada text-primary font-bold text-2xl md:text-3xl">
          Explore nossos produtos
        </h1>
        <p className="text-outline text-sm">
          Design funcional e entrega rápida para o seu dia a dia
        </p>

        <div className="lg:flex lg:items-center lg:justify-between">
          <form
            className="mt-3 md:mt-5 lg:mb-4 md:flex md:items-center md:justify-between lg:justify-start gap-4 lg:w-3xl"
            onSubmit={(event) => event.preventDefault()}
          >
            <input
              className="py-2 px-3 w-full md:w-[60%] rounded-lg bg-surfacecontainerlowest border border-outlinevariant text-base"
              type="text"
              placeholder="Buscar produtos..."
              onChange={(event) => setSearchProducts(event.target.value)}
            />
            <p className="hidden md:block text-outline text-base">
              {filteredProducts.length} produtos
            </p>
          </form>

          <div className="mt-3 mb-5 md:mt-4 flex gap-2 overflow-x-auto no-scrollbar">
            {filters.map((filter) => (
              <Filter
                key={filter}
                filter={filter}
                filterSelected={filterSelected}
                setFilterSelected={() => setFilterSelected(filter)}
              />
            ))}
          </div>
        </div>

        <hr className="hidden md:block text-outline" />

        <div className="mt-5 lg:mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5 lg:gap-7">
          {filteredProducts.map((product) => {
            const qtdInCart =
              cart.products.find((item) => item.id === product.id)?.qtd ?? 0;
            const productWithAvailableStock = {
              ...product,
              amount: Math.max(0, product.amount - qtdInCart),
            };

            return (
              <CardProduct
                key={product.id}
                product={productWithAvailableStock}
                addProductToCart={handleAddProduct}
              />
            );
          })}
        </div>
      </Container>
    </main>
  );
}
