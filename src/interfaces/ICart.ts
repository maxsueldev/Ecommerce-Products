import IProduct from "./IProduct";

export interface ICartProduct extends IProduct {
  qtd: number;
}

export default interface ICart {
  products: ICartProduct[];
  qtd_total: number;
  price_total: number;
}
