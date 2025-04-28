import OTPForm from "@/components/auth/otp";
import { Metadata } from "next";
export const metadata: Metadata = {
    title: "OTP",
    description: "Send OTP to your account",
  }
  
  export default function OTP() {
    return (
      <>
      <OTPForm/>
      </>
    )
  }
  