import { cn } from "@/lib/utils";
import React from "react";
import { BentoGrid } from "../ui/bento-grid";
import {
  Span1,
  Span2,
  Span3,
  Span4,
  Span6,
} from "@/components/bento-grid";
const Features = ({ className }: { className?: string }) => {
  return (
    <section className={cn("flex flex-col gap-10", className)}>
      <div className="h-fit mt-20 flex justify-center flex-col gap-5">
        <h1 className="text-center font-thin text-5xl text-appLightWhite">
          Power Up Your Scheduling
          <br />
          with Appointy's Smart Features
        </h1>
        <p className="text-center self-center text-white/80 text-lg max-w-xl ">
          Appointy goes beyond basic booking. Our innovative features help you
          streamline your schedule, impress your clients, and grow your
          business.
        </p>
      </div>
      <div>
        <BentoGrid className="max-w-6xl mx-auto md:auto-rows-[27rem] mb-20">
          {/* --------------------------------------- */}
          <Span1 className="row-span-1 md:col-span-3" />
          <Span2 className="row-span-1 md:col-span-3" />
          {/* --------------------------------------- */}
          <Span3 className="row-span-1 md:col-span-2" />
          <Span4 className="row-span-1 md:col-span-4" />
          {/* --------------------------------------- */}
          <Span6 className="row-span-1 md:col-span-6" />
        </BentoGrid>
      </div>
    </section>
  );
};

export default Features;

