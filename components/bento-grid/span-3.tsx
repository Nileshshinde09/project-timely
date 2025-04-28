import { cn } from "@/lib/utils";
import React from "react";
import { Button } from "../ui/button";
import Link from "next/link";

const Span3 = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn(
        "border border-zinc-700 bg-appPurple overflow-hidden rounded-xl group/bento hover:shadow-xl transition duration-200 shadow-input dark:shadow-none justify-between flex flex-col space-y-4 relative",
        className
      )}
    >
      <h1 className="abosolute z-[9999] top-0 text-appWhite text-4xl text-left m-5 ">
        Explore More Featured
        <br />
        From Our Product
      </h1>
      <Link href={"/profile"} className="absolute z-[9999] p-2 flex justify-center items-center hover:cursor-pointer bottom-10 md:left-5 max-md:right-10 w-32 text-md bg-white hover:bg-white/90 rounded-3xl mx-3 text-black">
        <span>View More</span>
      </Link>
      <div className="absolute top-0 w-full h-full bg-grid-bento-card-white/[0.3] rounded-xl [mask-image:radial-gradient(ellipse_at_center,white,transparent)]"></div>
    </div>
  );
};

export default Span3;
