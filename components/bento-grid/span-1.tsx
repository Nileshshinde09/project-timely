import { cn } from "@/lib/utils";
import Image from "next/image";
import React from "react";

const Span1 = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn(
        "relative overflow-hidden  bg-gradient-to-t from-appPurple/15 via-appPurple/5 to-appBlack rounded-xl group/bento hover:shadow-xl transition duration-200 shadow-input dark:shadow-none  dark:bg-black dark:border-white/[0.2] border border-zinc-700 justify-between flex flex-col space-y-4",
        className
      )}
    >
      <h1 className="text-appWhite text-3xl text-center mt-5">
        Automated Reminders
        <br />
        and Follow-Ups
      <p className="text-center text-white/80 text-base mt-5">
        Streamline Comunication with Automated<br/> Reminders and Follow-Ups
      </p>
      </h1>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[15rem] w-[10rem] bg-appPurple/50 blur-3xl" />
      <div className="h-32 absolute bottom-0 w-full bg-appPurple/20 blur-3xl" />
      <div className="h-full absolute left-0 w-1 bg-appPurple blur-3xl" />
      <div className="h-full absolute right-0 w-1 bg-appPurple blur-3xl" />

      <Image
        src={"/bento-grid/pop-up.png"}
        width={300}
        height={300}
        alt="popup image"
        className="absolute bottom-0 left-1/2 -translate-x-1/2 max-md:hidden"
      />
    </div>
  );
};

export default Span1;
