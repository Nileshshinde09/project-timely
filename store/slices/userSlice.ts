import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { userState, currentAuthPageType, UserData } from "@/store/types";

const initialState: userState = {
  status: false,
  userData: null,
  isEmailAuthenticated: false,
  profileImageUrl: "",
  currentAuthPage:"otp",
};

export const counterSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    login: (state, action: PayloadAction<UserData>) => {
      state.status = true;
      state.userData = action.payload;
    },
    logout: (state) => {
      state.status = false;
      state.userData = null;
    },
    emailAuthenticated: (state, action: PayloadAction<boolean>) => {
      state.isEmailAuthenticated = action.payload;
    },
    
    setProfileImage: (state, action: PayloadAction<string>) => {
      state.profileImageUrl = action.payload;
    },
    setCurrentAuthPage: (state, action: PayloadAction<currentAuthPageType>) => {
      state.currentAuthPage = action.payload;
    },
  },
});

export const {
  login,
  logout,
  emailAuthenticated,
  setProfileImage,
  setCurrentAuthPage
} = counterSlice.actions;

export default counterSlice.reducer;
