import React from "react";
import { NeonGradientCard } from "../ui/neon-gradient-card";
import { cn } from "@/lib/utils";

const Labels = ({ className }: { className?: string }) => {
  return (
    <section className={cn("bg-appPurple relative",className)}>
      <NeonGradientCard
        borderRadius={34}
        borderSize={0}
        className="dark rounded-none w-full h-20 bg-appPurple "
      >
        <div className="dark w-full h-[5rem] bg-appPurple"/>
      </NeonGradientCard>
      <div className="dark absolute left-1/2 -translate-x-1/2 z-20 top-0 bg-appPurple/5 h-[40rem] -mt-[35rem] rounded-t-full w-full blur-3xl"/>
    </section>
  );
};

export default Labels;
