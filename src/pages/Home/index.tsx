import { useContext, useState } from "react";
import { ProductsContext } from "../../context/Products";
import Container from "../../components/Container";
import Filter from "../../components/Filter";
import CardProduct from "../../components/CardProduct";
import { CartContext } from "../../context/Cart";

export default function Home() {
  const { products } = useContext(ProductsContext);
  const { addProductToCart } = useContext(CartContext);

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
    <main className="py-6">
      <Container>
        <h1 className="font-radioCanada text-primary font-bold text-2xl">
          Explore nossos produtos
        </h1>
        <p className="text-outline text-sm">
          Design funcional e entrega rápida para o seu dia a dia
        </p>

        <form className="mt-3" onSubmit={(event) => event.preventDefault()}>
          <input
            className="py-2 px-3 w-full rounded-lg bg-surfacecontainerlowest border border-outlinevariant text-base"
            type="text"
            placeholder="Buscar produtos..."
            onChange={(event) => setSearchProducts(event.target.value)}
          />
        </form>

        <div className="mt-3 flex gap-2 overflow-x-auto no-scrollbar">
          {filters.map((filter) => (
            <Filter
              key={filter}
              filter={filter}
              filterSelected={filterSelected}
              setFilterSelected={() => setFilterSelected(filter)}
            />
          ))}
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          {filteredProducts.map((product) => (
            <CardProduct
              key={product.id}
              product={product}
              addProductToCart={() => addProductToCart(product)}
            />
          ))}
        </div>
      </Container>
    </main>
  );
}
