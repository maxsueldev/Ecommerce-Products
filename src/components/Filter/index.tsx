import { Dispatch, SetStateAction } from "react";

interface IFilterProps {
  filter: string;
  filterSelected: string;
  setFilterSelected: Dispatch<SetStateAction<string>>;
}

const Filter = ({
  filter,
  filterSelected,
  setFilterSelected,
}: IFilterProps) => {
  return (
    <div
      className={`py-2 px-3 border border-outlinevariant rounded-2xl cursor-pointer ${filter === filterSelected ? "bg-primary text-surfacecontainerlowest" : "bg-surfacecontainerlowest text-primary"}`}
      onClick={() => setFilterSelected(filter)}
    >
      <p className="text-xs font-semibold">{filter}</p>
    </div>
  );
};

export default Filter;
