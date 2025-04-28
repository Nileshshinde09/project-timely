export type currentAuthPageType = "Sign Up" | "Sign In" | "otp";
export interface UserData{
  id: string;
  username?: string;
  email:string;
  image?: string;
  name:string;
};
export interface userState {
  status: boolean;
  userData: UserData | null;
  isEmailAuthenticated: boolean;
  profileImageUrl: string | null;
  currentAuthPage: currentAuthPageType;
}
