// import { useContext } from "react";
// import { ProductsContext } from "../../context/Products";
// import Card from "../../components/Card";

import { useState } from "react";
import Container from "../../components/Container";
import Filter from "../../components/Filter";

export default function Home() {
  // const { products } = useContext(ProductsContext);
  const filters = [
    "Todos",
    "Áudio",
    "Periféricos",
    "Escritório",
    "Acessórios",
    "Casa",
  ];

  const [filterSelected, setFilterSelected] = useState("Todos");

  return (
    <main>
      <Container>
        <h1 className="mt-6 font-radioCanada text-primary font-bold text-2xl">
          Explore nossos produtos
        </h1>
        <p className="text-outline text-sm">
          Design funcional e entrega rápida para o seu dia a dia
        </p>

        <form className="mt-3">
          <input
            className="py-2 px-3 w-full rounded-lg bg-surfacecontainerlowest border border-outlinevariant text-base"
            type="text"
            placeholder="Buscar produtos..."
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
      </Container>
    </main>
  );
}
