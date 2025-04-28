import { cn } from "@/lib/utils";
import React from "react";
import { motion } from "framer-motion";
import { PiPhoneCallFill } from "react-icons/pi";
import { IoCheckmarkSharp } from "react-icons/io5";
import { Button } from "../ui/button";
import { SlPeople } from "react-icons/sl";
import { HiPhoneMissedCall } from "react-icons/hi";
import { BsSearch } from "react-icons/bs";
import { HiVideoCamera } from "react-icons/hi2";
import { MdGroups2 } from "react-icons/md";
import { FiLink } from "react-icons/fi";

const Span2 = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn(
        "relative overflow-hidden bg-gradient-to-t from-appPurple/15 via-appPurple/5 to-appBlack rounded-xl group/bento hover:shadow-xl transition duration-200 shadow-input dark:shadow-none dark:bg-black dark:border-white/[0.2] border border-zinc-700 justify-between flex flex-col space-y-4",
        className
      )}
    >
      <h1 className="text-appWhite text-3xl text-center mt-5">
        Automated Reminders
        <br />
        and Follow-Ups
        <p className="text-center text-white/80 text-base mt-5">
          Streamline Communication with Automated
          <br /> Reminders and Follow-Ups
        </p>
      </h1>
      
      <motion.div
        className="absolute max-md:hidden overflow-hidden h-[10rem] w-full bottom-10 flex flex-col justify-between"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="flex gap-7">
          <div className="w-12 h-12 flex justify-center items-center bg-appPurple rounded-full border-2 border-appLightWhite">
            <PiPhoneCallFill className="fill-appLightWhite w-7 h-7" />
          </div>
          <Button className="bg-neutral-700 mt-3 w-fit rounded-3xl h-12 px-7 text-md -rotate-6">
            <SlPeople className="w-10 h-10 fill-appWhite" />
            One on One
          </Button>
          <div className="w-12 h-12 flex justify-center items-center bg-appLightWhite rounded-full border-2 border-appLightWhite">
            <IoCheckmarkSharp className="w-7 h-7 stroke-appPurple" />
          </div>
          <Button className="bg-appPurple w-fit rounded-3xl h-12 px-7 text-md">On Call</Button>
          <div className="w-12 h-12 flex justify-center items-center bg-red-500 rounded-full border-2 border-appLightWhite">
            <HiPhoneMissedCall className="fill-appLightWhite w-7 h-7" />
          </div>
        </div>
        <div className="flex gap-7 justify-end">
          <Button className="bg-neutral-100 border border-white text-black mt-3 w-fit rounded-3xl h-12 px-7 text-md">
            <BsSearch className="w-10 h-10 fill-appBlack" />
            One Off
          </Button>
          <Button className="bg-neutral-950 rotate-6 mb-3 border border-white mt-3 w-fit rounded-3xl h-12 px-7 text-md">
            <MdGroups2 className="w-10 h-10 fill-appWhite" />
            Group Meeting
          </Button>
          <div className="w-12 h-12 flex justify-center items-center bg-transparent rounded-full border-2 border-appLightWhite">
            <HiVideoCamera className="w-7 h-7 fill-appWhite" />
          </div>
          <div className="w-12 h-12 flex justify-center items-center bg-appLightWhite rounded-full border-2 border-appLightWhite">
            <FiLink className="w-7 h-7 stroke-appPurple" />
          </div>
        </div>
      </motion.div>
      
      <div className="absolute bottom-0 left-1/2 translate-x-1/2 h-[25rem] w-[10rem] bg-appPurple/30 blur-3xl" />
      <div className="h-full absolute left-0 w-1 bg-appPurple blur-3xl" />
      <div className="h-full absolute right-0 w-1 bg-appPurple blur-3xl" />
    </div>
  );
};

export default Span2;