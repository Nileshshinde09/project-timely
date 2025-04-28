import { cn } from "@/lib/utils";
import React from "react";
import Image from "next/image";
import IntroButtons from "../intro-buttons";
const IntroSection = ({ className }: { className?: string }) => {
  return (
    <section
      className={cn(
        "h-screen flex flex-col gap-6 bg-grid-intro-black/[0.35]",
        className
      )}
    >
      <div className="h-fit mt-32 flex justify-center flex-col">
        <h1 className="text-center text-5xl md:text-7xl text-appLightWhite">
          Scheduling Infrastructure <br />
          for everyone.
        </h1>
        <p className="text-center self-center text-white/80 text-lg max-w-2xl ">
          Meet Appointy, the ever-scaling scheduler for everyone. Focus on
          meeting, not making meetings. Free for individuals.
        </p>
      </div>
      <IntroButtons />
      <div className="absolute bottom-0 md:left-1/2 md:-translate-x-1/2 text-white z-50">
        <Image
          src={"/home-img-2.png"}
          height={650}
          width={650}
          alt="home image"
          className="max-md:w-[35rem]"
        />
      </div>
      <div className="absolute z-20 bottom-0 left-1/2 -translate-x-1/2 bg-appPurple/15 rounded-t-full w-[40rem] h-[25rem] blur-3xl " />
    </section>
  );
};

export default IntroSection;
