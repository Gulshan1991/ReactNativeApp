import { Product, RawApiResponse } from "../types/Product.types";
import { GlobalConst } from "../constants/GlobalConst";

export const fetchProducts = async (): Promise<RawApiResponse | undefined> => {
    
    try {
    const response= await fetch( GlobalConst.apiUrl.dev );

    if (!response.ok)
    {
        throw new Error(`Http error! status: ${response.status}`);
    }
    
    const json: RawApiResponse = await response.json();
    console.log('Api response:', json);
    return json;
    } catch (error) {
         console.error("Fetch error", error);
         
       return undefined;
    }
};