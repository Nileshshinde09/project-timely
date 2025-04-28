"use client";
// This is Timely project
import Workflow from "@/components/hero-section/workflow";
import Features from "@/components/hero-section/features";
import IntroSection from "@/components/hero-section/intro-section";
import Labels from "@/components/hero-section/labels";
import NavBar from "@/components/hero-section/nav-bar";
import Testimonial from "@/components/hero-section/testimonial";
import Footer from "@/components/hero-section/footer";
import { useEffect } from "react";
import axios from "axios";
import { login } from "@/store/slices/userSlice";
import { useAppDispatch } from "@/store/hooks";
import { getUserData } from "@/services/user.service";

export default function Home() {
  const dispatch = useAppDispatch();
  useEffect(() => {
    ;(async()=>{
      const response = await axios.get("/api/auth/session")
      if(response?.data?.user){
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const data:any = await getUserData(response.data.user?.id as string)
        if(data){
          dispatch(login(data));
        }
      }
    })()
  }, [dispatch]);

  return (
    <main className="relative bg-appBlack overflow-x-hidden h-screen w-full gap-10">
      <NavBar className="absolute left-1/2 -translate-x-1/2" />
      <IntroSection className="dark w-full" />
      <Labels className="dark w-full" />
      <Features className="w-full max-w-7xl mx-auto" />
      <Workflow className="w-full max-w-7xl mx-auto" />
      <Testimonial className="w-full max-w-7xl mx-auto" />
      <Footer className="w-full" />
    </main>
  );
}
