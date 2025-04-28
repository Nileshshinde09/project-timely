import { cn } from "@/lib/utils";
import Image from "next/image";
import React from "react";
import { Button } from "../ui/button";
import { GoArrowRight } from "react-icons/go";
import { Separator } from "../ui/separator";

const Footer = ({ className }: { className?: string }) => {
  return (
    <footer className={cn("", className)}>
      <section className="max-w-7xl mx-auto relative h-[30rem] w-full overflow-hidden bg-appPurple rounded-3xl">
        <div className="absolute z-50 top-0 left-0 w-fit m-14">
          <h1 className="text-left text-5xl text-appLightWhite">
            Streamline Your Schedule,
            <br /> Supercharge Your Business.
          </h1>
          <p className="text-left mt-4  text-white/80 text-lg max-w-xl ">
            Get started with the world's leading Scheduling Automation Platform
            in seconds - for free.
          </p>
        </div>
        <div className=" flex gap-3 absolute z-[50] bottom-0 m-14">
          <Button className="w-[10rem] h-[3rem] text-black bg-appLightWhite text-lg hover:bg-appLightWhite/80 rounded-3xl" >Try For Free<GoArrowRight className="text-appPurple"/></Button>
          <Button className="w-[10rem] h-[3rem] border-2 border-appLightWhite text-lg bg-appWorkflowBG/20 hover:bg-appWorkflowBG/30 rounded-3xl text-appLightWhite">Lear More</Button>
        </div>
        <Image
          src={"/footer-mobile.png"}
          width={550}
          height={550}
          className="absolute z-[9999] bottom-0 right-20"
          alt="footer image"
        />
        <div className="absolute top-0 w-full h-full bg-grid-bento-card-white/[0.3] rounded-xl [mask-image:radial-gradient(ellipse_at_center,white,transparent)]" />
        <div className="absolute -ml-[15rem] -mb-[5rem] top-0 rotate-45 w-[35rem] h-[20rem] bg-appPurple blur-2xl" />
        <div className="absolute -ml-[15rem] -mb-[5rem] bottom-0 rotate-45 w-[40rem] h-[40rem] bg-appPurple blur-2xl" />
        <div className="absolute -rotate-45 -mt-[10rem] z-0 top-0 right-0 w-[10rem] h-[40rem] bg-appPurple blur-2xl" />

        <div className="absolute rotate-45 z-0 top-0 right-0 w-[10rem] h-[40rem] bg-appPurple blur-3xl" />
        <div className="absolute z-20 rounded-full top-0 right-0 -mt-[5rem] -mr-[5rem] w-[20rem] h-[20rem] bg-appLightWhite/20 blur-3xl" />
      </section>

      <section className="w-full mt-20 ">
        <div className="my-20">
          <Separator className="w-full bg-zinc-600"/>
          <p className="text-white/60 mt-10 text-center text-sm">© Copyright 2024. All Rights Reserved by Timely</p>
        </div>
      </section>
    </footer>
  );
};

export default Footer;
