import { Text, View } from "react-native";
import { ProductItemProps } from "../ProductItem/ProductItem.type";
import { styles } from "./ProductDetail.style";

const ProductDetail: React.FC<ProductItemProps> = ({product}) => {

    return (
         
       <View style={styles.container}>
         <Text style={styles.name}>{product.productName}</Text>
         <View style={styles.priceContainer}>
            <Text style={styles.textBold}>Price:</Text>
            <Text style={styles.textBase}>{product.productPrice}</Text>
         </View>
         <View>
            <Text style={styles.textBold}>Desc:</Text>
            <Text style={styles.textBase}>{product.productDesc}</Text>
         </View>
       </View>

    );

};

export default ProductDetail;