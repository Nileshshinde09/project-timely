import { cn } from "@/lib/utils";
import Image from "next/image";
import React from "react";

const Span4 = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn(
        " bg-appBlack overflow-hidden relative rounded-xl bg-gradient-to-t from-appPurple/15 via-appPurple/5 to-appBlack group/bento hover:shadow-xl transition duration-200 shadow-input dark:shadow-none border border-zinc-700  flex flex-col space-y-4",
        className
      )}
    >
      <h1 className="text-appWhite text-3xl text-left m-5">
       Customizable
        <br />
        Booking pages
        <p className="text-left text-white/80 text-base mt-2">
         Customizable booking pages let you <br/>
         create a branded booking experience
        </p>
      </h1>
      <Image
        src={"/bento-grid/event-card.png"}
        width={300}
        height={300}
        alt="popup image"
        className="absolute z-10 max-sm:hidden right-10 top-1/2 -translate-y-1/2 rounded-lg"
      />
      <div className="absolute z-0 right-10 bg-appPurple max-sm:bg-appPurple/20 blur-3xl top-1/2 -translate-y-1/2 rounded-lg h-[18rem] w-[18.5rem]"/>
    </div>
  );
};

export default Span4;
