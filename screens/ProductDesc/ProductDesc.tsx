import ProductDetail from "../../components/ProductDetail/ProductDetail";
import { Props } from "./ProductDesc.type";

const ProductDesc: React.FC<Props> = ({route}: Props) => {
    return <ProductDetail product={route.params.product} />;
};

export default ProductDesc;
