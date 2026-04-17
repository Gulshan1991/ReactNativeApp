import { useState, useEffect } from "react";
import { Product, RawApiProduct } from "../../types/Product.types";
import { fetchProducts } from "../../managers/apiManager";
import { useAppDispatch, useAppSelector } from "../../hooks/hooks";
import { storeProducts } from "../../store/productsSlice";
import { RootState } from "../../store/store";
import { getStoredProductsDevice, storeProductsDevice } from "../../managers/deviceManager";

export const useProductsViewModel = () => {
    //const [ products, setProducts ] = useState<Product[]>([]);
    const products = useAppSelector( (state: RootState) => { 
        console.log('FULL REDUX STATE:', state);
        return state.productsList.products } );
    const [ loading, setloading ]  = useState(true);
    console.log('Before Fetched Product', products);
    const dispatch = useAppDispatch();

    const parseProductData = (rawProduct: RawApiProduct): Product => {      
         return {
              id: String(rawProduct.id) ?? 'e1',
              productName: rawProduct.title ?? '',
              productPrice: rawProduct.price ?? 3,
              productDesc:rawProduct.description ?? '',
         };    
    }; 

    const getProducts = async () => {

        setloading(true);
        const catched = await getStoredProductsDevice();
        console.log('Cached Product', catched);
        if (catched) {
        dispatch(storeProducts(catched));
        }
        try {
            fetchProducts().then( data => 
          {
             if (data)
             {
             const parseProducts = data.products.map((item) => parseProductData(item));
            
             //setProducts(parseProducts);
             dispatch(storeProducts(parseProducts));
             storeProductsDevice(parseProducts);
             } else {
               console.error('No data');
             }
        
          }).finally(() => setloading(false));
        } catch (error) {
            console.error('Error Fetching',error);
        }
        


        console.log('Parsed Product', products);
    };
    
    useEffect( () => { getProducts(); }, [] );

    return { products: products ?? [], loading };
};

