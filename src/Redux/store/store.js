import { configureStore } from "@reduxjs/toolkit";
import countReducer from '../slice/countSlice'
import userReducer from '../slice/userSlice';

export const  store = configureStore({
    reducer: {
        count: countReducer,
        users:userReducer
    }
})