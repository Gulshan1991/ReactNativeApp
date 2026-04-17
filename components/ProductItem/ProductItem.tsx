import { TouchableOpacity, View, Text } from 'react-native';
import { styles } from './ProductItem.style';
import { ProductItemProps } from './ProductItem.type';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types/navigation.types';

const ProductItem: React.FC<ProductItemProps> = ({product}) => {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();       
    const selectProductHandler = () => { 
       navigation.navigate('ProductDesc', {product: product} );
                  console.log();
  };
      

    return (
                <TouchableOpacity onPress={selectProductHandler}>
                  <View style={styles.container}>  
                   <View style={styles.innerContainer}>
                    <View style={styles.nameContainer}>
                      <Text style={styles.textBold}>Name:</Text>
                      <Text style={styles.textBase}>{product.productName}</Text>
                    </View>
                    <View style={styles.nameContainer}>
                      <Text style={styles.textBold}>Price:</Text>
                      <Text style={styles.textBase}>{product.productPrice}</Text>
                    </View>
                   </View>
                   <View style={styles.innerContainer}>
                    <Text style={styles.textBold}>Description:</Text>
                    <Text style={[styles.textBase, styles.description]}>{product.productDesc}:</Text>
                   </View>
                  </View>
                </TouchableOpacity>

    );
};

export default ProductItem;