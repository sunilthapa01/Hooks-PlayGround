import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import UserData from "../../service/userService";

 export const fetchUser = createAsyncThunk('fetchUser', async () => {
     const response = await UserData();
     return response.data
 })

export const UserSlice = createSlice({
    name: 'user',
    initialState: {
        isLoading: true,
        data: [],
        isError: false
    },
    extraReducers: (builder) => {
        builder.addCase(fetchUser.pending, (state) => {
            state.isLoading = true;
            // state.data = false
        })
        builder.addCase(fetchUser.fulfilled, (state, action) => {
            state.isLoading = false;
            state.data = action.payload;
        })
        builder.addCase(fetchUser.rejected, (state, action) => {
            alert('Error Something ! ', state.data)
            console.log(action.payload)
        })
 
    }
})

export default UserSlice.reducer
