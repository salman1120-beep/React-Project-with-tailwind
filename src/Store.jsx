import { configureStore } from "@reduxjs/toolkit";
import ProductReducer from "./ProductSlice";
const store = configureStore({
    reducer:{
        productData: ProductReducer
    }
})

export default store