import { createSlice } from "@reduxjs/toolkit";

const CounterSlice = createSlice({
  name: "Count",
  initialState: {
    item: 0,
    cartItems: [], // array lagu keydiyo rooms la doortay
  },
  reducers: {
    increment: (state, action) => {
      state.item += 1;
      state.cartItems.push(action.payload); // push room la xushay
    },
    removeItem: (state, action) => {
      state.cartItems = state.cartItems.filter(
        (_, index) => index !== action.payload
      );
      state.item -= 1;
    },
  },
});

export const { increment, removeItem } = CounterSlice.actions;
export default CounterSlice.reducer;
