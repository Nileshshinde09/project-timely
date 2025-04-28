import { cn } from "@/lib/utils";
import Iphone15Pro from "../magicui/iphone-15-pro";
import { IoWifiSharp } from "react-icons/io5";
import { FaBatteryFull } from "react-icons/fa6";
import { FaSignal } from "react-icons/fa";
import { BsBoxFill } from "react-icons/bs";
import Image from "next/image";
import { Separator } from "../ui/separator";
const Workflow = ({ className }: { className?: string }) => {
  return (
    <section
      className={cn(
        "relative flex shadow-md shadow-black flex-col bg-appWorkflowBG border-[2px] border-zinc-700  min-h-screen rounded-3xl",
        className
      )}
    >
      <div className="h-fit mt-24 flex justify-center flex-col">
        <h1 className="text-center text-7xl text-appLightWhite">
          How Timely Works For You?
        </h1>
        <p className="text-center mt-5 self-center text-white/80 text-lg max-w-2xl ">
          Providers an overview of Timely's platform. Easily book appointments.
          Manage calendars, and streamline your scheduling process to save time.
        </p>
      </div>

      <div className="relative w-full h-[40rem] flex justify-center items-center ">
        <Iphone15Pro className="absolute z-30 dark size-[30rem] mx-auto " />
        <div className=" relative z-50 size-[28.7rem] w-[13.5rem] rounded-[1.9rem] mx-auto">
          <div className="relative text-white px-5 pt-2 flex gap-1 justify-end items-center">
            <p className="absolute left-4 text-xs self-justify-start">12:00</p>
            <FaSignal size={13} /> <IoWifiSharp size={13} />
            <FaBatteryFull size={13} />
          </div>
          <h1 className="font-sans text-lg flex gap-1 justify-center items-center text-appLightWhite text-center mt-5">
            <BsBoxFill size={20} /> Timely
          </h1>
          <Image
            src="/mobile-content.png"
            width={180}
            height={180}
            alt="mobile content"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -mt-10"
          />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full mt-24">
            <h1 className="text-center text-lg text-appLightWhite">
              Smart, Simple
              <br /> Scheduling Anytime.
            </h1>
            <p className="text-center mt-1 self-center text-white/80 text-xs max-w-2xl ">
              Effortless Scheduling Anytime, Anywhere with Timely.
            </p>
          </div>
          <div className="bg-appWhite/30 rounded-3xl h-8 bottom-7 absolute left-1/2 -translate-x-1/2 w-[90%] flex justify-between" />
          <div className="bg-appWhite ml-2 rounded-3xl  h-8 bottom-7 absolute w-[70%] flex justify-center items-center">
            <p className="text-appBlack text-sm mt-1 ml-1">
              Get Started <span className="text-appBlack/50">{">"}</span>
              <span className="text-appBlack/70">{">"}</span>
              <span className="text-appBlack/90">{">"}</span>
            </p>
          </div>
        </div>
        {/* decorations code */}
        <Separator className="absolute bg-appLightWhite/50 w-20  h-[2px] left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 -ml-[7rem]" />
        <Separator className="absolute bg-appLightWhite/50 w-20  h-[2px] left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 ml-[7rem]" />
        <Separator
          orientation="vertical"
          className="absolute bg-appLightWhite/50 w-[2px]  h-[15rem] left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 -ml-[9.5rem]"
        />
        <Separator
          orientation="vertical"
          className="absolute bg-appLightWhite/50 w-[2px]  h-[15rem] left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 ml-[9.5rem]"
        />
        <Separator className="absolute bg-appLightWhite/50 w-10 h-[2px] left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 -ml-[10.7rem] -mt-[7.5rem]" />
        <Separator className="absolute bg-appLightWhite/50 w-10 h-[2px] left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 -ml-[10.7rem] mt-[7.5rem]" />
        <Separator className="absolute bg-appLightWhite/50 w-10 h-[2px] left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 ml-[10.7rem] -mt-[7.5rem]" />
        <Separator className="absolute bg-appLightWhite/50 w-10 h-[2px] left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 ml-[10.7rem] mt-[7.5rem]" />
        <Separator className="absolute bg-appLightWhite/50 w-20  h-[2px] left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 -ml-[7rem]" />

        <div className="absolute z-[999] left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 -ml-[9.5rem] blur-sm items-center w-4 h-4 bg-appLightWhite rounded-full" />
        <div className="absolute z-[999] left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 ml-[9.5rem] blur-sm items-center w-4 h-4 bg-appLightWhite rounded-full" />

        <div className="absolute z-[999] left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 -ml-[9.5rem] -mt-[7.5rem] blur-sm items-center w-4 h-4 bg-appLightWhite rounded-full" />
        <div className="absolute z-[999] left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 -ml-[9.5rem] mt-[7.5rem] blur-sm items-center w-4 h-4 bg-appLightWhite rounded-full" />
        <div className="absolute z-[999] left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 ml-[9.5rem] -mt-[7.5rem] blur-sm items-center w-4 h-4 bg-appLightWhite rounded-full" />
        <div className="absolute z-[999] left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 ml-[9.5rem] mt-[7.5rem] blur-sm items-center w-4 h-4 bg-appLightWhite rounded-full" />

        <div className="absolute z-[999] left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 -ml-[12rem] -mt-[7.5rem] blur-sm items-center w-4 h-4 bg-appLightWhite rounded-full" />
        <div className="absolute z-[999] left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 -ml-[12rem] mt-[7.5rem] blur-sm items-center w-4 h-4 bg-appLightWhite rounded-full" />
        <div className="absolute z-[999] left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 ml-[12rem] -mt-[7.5rem] blur-sm items-center w-4 h-4 bg-appLightWhite rounded-full" />
        <div className="absolute z-[999] left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 ml-[12rem] mt-[7.5rem] blur-sm items-center w-4 h-4 bg-appLightWhite rounded-full" />
        {/* end */}
        {/* Cards */}
        <div className="absolute top-0 left-0 z-10 w-[20rem] h-[14rem] ml-[8rem] mt-[5rem]">
          <div
            className={
              "relative w-full h-full bg-appCardBackground border-[2.3px] overflow-hidden border-zinc-700 rounded-2xl p-4"
            }
          >
            <div className="absolute right-0 top-0 w-12 h-12 bg-appLightWhite rounded-2xl blur-3xl" />
            <div className="text-appBlack w-8 h-8 flex justify-center items-center bg-appWhite rounded-full">
              01
            </div>
            <h1 className="text-appLightWhite font-mono text-xl mt-4">
              Create Appointment Types
            </h1>
            <p className="text-appLightWhite/70 text-sm font-thin mt-4">
              Simplify scheduling with seamless booking tools for efficient
              calendar management.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 z-50 w-[20rem] h-[14rem] ml-[8rem] mb-[5rem]">
          <div
            className={
              "relative w-full h-full bg-appCardBackground border-[2.3px] overflow-hidden border-zinc-700 rounded-2xl p-4"
            }
          >
            <div className="absolute right-0 top-0 w-12 h-12 bg-appLightWhite rounded-2xl blur-3xl" />
            <div className="text-appBlack w-8 h-8 flex justify-center items-center bg-appWhite rounded-full">
              02
            </div>
            <h1 className="text-appLightWhite font-mono text-xl mt-4">
              Share Your Booking Link
            </h1>
            <p className="text-appLightWhite/70 text-sm font-thin mt-4">
              Share your booking link via your website, social media, or
              directly with clients for easy online booking.
            </p>
          </div>
        </div>
        <div className="absolute top-0 right-0 z-50 w-[20rem] h-[14rem] mr-[8rem] mt-[5rem]">
          <div
            className={
              "relative w-full h-full bg-appCardBackground border-[2.3px] overflow-hidden border-zinc-700 rounded-2xl p-4"
            }
          >
            <div className="absolute right-0 top-0 w-12 h-12 bg-appLightWhite rounded-2xl blur-3xl" />
            <div className="text-appBlack w-8 h-8 flex justify-center items-center bg-appWhite rounded-full">
              03
            </div>
            <h1 className="text-appLightWhite font-mono text-xl mt-4">
              Welcome to Timely! Let's get started.
            </h1>
            <p className="text-appLightWhite/70 text-sm font-thin mt-4">
              Reduce no-shows and stay organized with automatic appointment
              reminders.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 right-0 z-50 w-[20rem] h-[14rem] mr-[8rem] mb-[5rem]">
          <div
            className={
              "relative w-full h-full bg-appCardBackground border-[2.3px] overflow-hidden border-zinc-700 rounded-2xl p-4"
            }
          >
            <div className="absolute right-0 top-0 w-12 h-12 bg-appLightWhite rounded-2xl blur-3xl" />
            <div className="text-appBlack w-8 h-8 flex justify-center items-center bg-appWhite rounded-full">
              04
            </div>
            <h1 className="text-appLightWhite font-mono text-xl mt-4">
              Manage Appointments, Analyze and Payments
            </h1>
            <p className="text-appLightWhite/70 text-sm font-thin mt-4">
              Timely streamlines appointments, centralized scheduling & online
              payments, all in one go!
            </p>
          </div>
        </div>
        {/* End */}
      </div>
      <div className="absolute z-0 bottom-0 w-full h-[75%] bg-grid-workflow-white/[0.1] rounded-xl [mask-image:radial-gradient(ellipse_at_center,white,transparent)]"></div>
    </section>
  );
};

export default Workflow;
