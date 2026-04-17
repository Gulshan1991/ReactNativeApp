export interface Product {
   id: string;
   productName: string;
   productPrice: number;
   productDesc: string;
}

export interface RawApiProduct{
    id: number,
    title: string,
    price: number,
    description: string,
}

export interface RawApiResponse{
    products: RawApiProduct[],
    total: number,
}