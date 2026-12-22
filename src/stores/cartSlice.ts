import type { Cart } from "@/types/cart";
import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
	name: "cartSlice",
	initialState: {
		cart: {} as Cart,
	},
	reducers: {
		loadedCart(state, action) {
			state.cart = action.payload;
		},
	},
});

export const {} = cartSlice.actions;
export default cartSlice.reducer;
