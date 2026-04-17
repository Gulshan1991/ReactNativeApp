import { ActivityIndicator, View } from 'react-native';
import ProductsList from '../../components/ProductsList/ProductsList';
import { useProductsViewModel } from '../viewModels/ProductsViewModel';

const ProductsScreen: React.FC = () => {
    const { products, loading } = useProductsViewModel();
       
       console.log('products:', products);

    return (
               <ProductsList products={products} loading={loading}/>    
    ); 
};

export default ProductsScreen;