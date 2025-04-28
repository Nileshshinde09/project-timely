"use client";
import React from "react";
import { Button } from "./ui/button";
import { GoArrowRight } from "react-icons/go";
import { useRouter } from "next/navigation";

const IntroButtons = () => {
  const router = useRouter();
  const handleNavigate = (url: string) => router.push(url);
  return (
    <div className="flex justify-center gap-4 z-[9999]">
      <Button
        onClick={() => handleNavigate("/profile")}
        className="rounded-3xl w-36 h-12 text-lg bg-appPurple hover:bg-appPurple/90 border border-appPurple text-appLightWhite hover:scale-105 transition-all"
      >
        Get Started
        <GoArrowRight className="w-20 h-20" />
      </Button>
      <Button className="rounded-3xl w-fit h-12 text-lg border border-appLightWhite/20 bg-appBlack hover:bg-appBlack/60 hover:scale-105 transition-all text-appLightWhite">
        Learn More
      </Button>
    </div>
  );
};

export default IntroButtons;
