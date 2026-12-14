import type { User } from "@/types/user";
import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
	name: "userSlice",
	initialState: {
		user: {} as User,
		logIn: false,
	},
	reducers: {
		loadedUser: (state, action) => {
			state.user = action.payload;
			state.logIn = true;
		},
		resetUser: (state) => {
			state.user = {} as User;
			state.logIn = false;
		},
	},
});

export const { loadedUser, resetUser } = userSlice.actions;
export default userSlice.reducer;
