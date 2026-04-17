import AsyncStorage from "@react-native-async-storage/async-storage";
import { Product } from "../types/Product.types";

export const storeProductsDevice = async (products: Product[]) => {
    try {
        const jsonValue = JSON.stringify(products);
        await AsyncStorage.setItem('@product_list',jsonValue);
    } catch (error) {
        console.error('Error saving products',error);
    }

};


export const getStoredProductsDevice = async (): Promise<Product[] | null> => {
    try {
      const jsonValue =  await AsyncStorage.getItem('@product_list');
    return jsonValue != null? JSON.parse(jsonValue) : null;
    } catch (error) {
        console.error('Error reading products',error);
        return null;
    }    
};
