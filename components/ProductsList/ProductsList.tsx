import { FlatList } from 'react-native';
import { Product } from '../../types/Product.types';
import ProductItem from '../ProductItem/ProductItem';
import { ProductListProps } from './ProductsList.type';
import LoadingOverlay from '../UI/LoadingOverlay/LoadingOverlay';

function renderProductItem( { item }: { item: Product } )
{
    return <ProductItem product={item}/>;
}

const ProductsList: React.FC<ProductListProps> = ({products, loading}) => {

     if (loading) {
           return (
             <LoadingOverlay />
          );
         }

    return(
                <FlatList
                   data={products}
                   renderItem={renderProductItem}
                   keyExtractor={(item) => item.id}
                   />
                
    );
};

export default ProductsList;