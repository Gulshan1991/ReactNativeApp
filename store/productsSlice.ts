import { createSlice } from "@reduxjs/toolkit";


const productsSlice = createSlice(
    {
       name: 'products',
       initialState: {
        products: [],
       },
       reducers: {
          storeProducts: (state, action) => {
            console.log('slice action',action);
            state.products = action.payload;
            console.log('slice state',state.products);
          }
       },
    }
);

export const storeProducts = productsSlice.actions.storeProducts;
export default productsSlice.reducer;