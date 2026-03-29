import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    value: 0,
    name:''
}

const CountValue = createSlice({
    name: 'counter',
    initialState,
    reducers: {
        increament: (state) => {
            state.value += 1
        },
        decreament: (state) => {
            state.value -= 1
        },
        DisplayName: (state, actions) => {
            state.name = actions.payload
        }
    }
})

export const { increament, decreament, DisplayName} = CountValue.actions;
export default CountValue.reducer
    