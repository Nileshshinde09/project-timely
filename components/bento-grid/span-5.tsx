import { cn } from "@/lib/utils";
import React from "react";

const Span5 = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn(
        " bg-appBlack rounded-xl group/bento hover:shadow-xl transition duration-200 shadow-input dark:shadow-none border border-zinc-700  flex flex-col space-y-4",
        className
      )}
    ></div>
  );
};

export default Span5;
