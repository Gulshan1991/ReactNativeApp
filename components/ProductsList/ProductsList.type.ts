import { Product } from "../../types/Product.types";

export interface ProductListProps {
   products: Product[];
   loading: boolean;
}