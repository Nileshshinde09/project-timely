"use client";
import { cn } from "@/lib/utils";
import React, { useEffect, useState } from "react";
import { GoArrowLeft, GoArrowRight } from "react-icons/go";
import { Button } from "../ui/button";
import TestimonialCard from "../testimonial-card";
import { motion } from "framer-motion";

const Testimonial = ({ className }: { className?: string }) => {
  const [activeIndex, setActiveIndex] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);
  const [windowWidth, setWindowWidth] = useState(1024); // Default to a desktop width

  useEffect(() => {
    // Function to update window width
    const updateWidth = () => setWindowWidth(window.innerWidth);

    updateWidth(); // Set the initial width
    window.addEventListener("resize", updateWidth);

    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  const handlePrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
    setTimeout(() => setIsAnimating(false), 500);
  };

  const handleNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
    setTimeout(() => setIsAnimating(false), 500);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(interval);
  }, [activeIndex]);

  const getCardStyles = (index: number) => {
    const totalCards = testimonials.length;
    const cardAngle = (2 * Math.PI) / totalCards;

    let relativePosition = index - activeIndex;
    if (relativePosition < 0) relativePosition += totalCards;
    if (relativePosition >= totalCards) relativePosition -= totalCards;

    const angle = relativePosition * cardAngle;
    const radius = windowWidth < 768 ? 200 : 300; // Use state value

    let zIndex = 10;
    let opacity = 1;
    let scale = 1;

    if (index === activeIndex) {
      zIndex = 30;
      scale = 1.1;
    } else if (
      index === (activeIndex + 1) % totalCards ||
      index === (activeIndex - 1 + totalCards) % totalCards
    ) {
      zIndex = 20;
      scale = 0.9;
    } else {
      zIndex = 10;
      scale = 0.8;
    }

    const x = Math.sin(angle) * radius;
    const z = Math.cos(angle) * radius * -1;
    const rotateY = (angle * 180) / Math.PI;

    return {
      zIndex,
      opacity,
      scale,
      x,
      z,
      rotateY,
    };
  };
  return (
    <section
      className={cn(
        "relative text-appLightWhite mt-28 h-[50rem] p-10 bord1er-[2px] border-zinc-700 rounded-3xl ",
        className
      )}
    >
      <div className="absolute w-fit left-10 z-50">
        <h1 className="text-left text-5xl text-appLightWhite">
          Hear What Happy
          <br /> <span className="opacity-70">Timely</span> Users are Saying
        </h1>
        <p className="text-left mt-4 text-white/80 text-lg max-w-2xl ">
          Real people, real results. See how Timely is<br/>helping businesses like yours thirve.
        </p>
      </div>
      <div className="absolute w-full h-full flex items-center justify-center">
          {testimonials.map((testimonial, index) => {
            const styles = getCardStyles(index)

            return (
              <motion.div
                key={testimonial.id}
                className="absolute w-full max-w-md"
                initial={false}
                animate={{
                  x: styles.x,
                  z: styles.z,
                  rotateY: styles.rotateY,
                  scale: styles.scale,
                  opacity: styles.opacity,
                }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 30,
                }}
                style={{
                  zIndex: styles.zIndex,
                  transformStyle: "preserve-3d",
                }}
              >
                <TestimonialCard testimonial={testimonial} />
              </motion.div>
            )
          })}
        </div>
      <div className="absolute z-50 flex gap-3 right-[10rem] top-[10rem]">
        <Button  onClick={handlePrev} className=" w-20 rounded-3xl border border-border/20"><GoArrowLeft className="w-20 h-20 dark:text-appBlack text-appLightWhite"/></Button>
        <Button onClick={handleNext} className=" w-20 rounded-3xl border border-border/20 bg-appPurple hover:bg-appPurple/80"><GoArrowRight className="w-20 h-20 stroke-appLightWhite fill-appLightWhite text-appLightWhite"/></Button>
      </div>
      {/* blur effect */}
      <div className="absolute blur-3xl top-1/2 -translate-y-1/2 right-0 w-[25rem] h-[32rem] bg-appPurple/20 -rotate-45 rounded-full"/>
      <div className="absolute blur-3xl top-1/2 -translate-y-1/2 left-0 w-[25rem] h-[32rem] bg-appPurple/20 rotate-45 rounded-full" />
      {/* end */}
    </section>
  );
};

export default Testimonial;


const testimonials = [
  {
    id: 1,
    quote:
      "Timely builds rock-solid trust & convenience. Patients schedule directly online, manage appointments on the go, get automated & personalized reminders. Integrates seamlessly with my existing software. A win-win for both me and patients, boosting patient satisfaction!",
    name: "Dr. William Chen",
    title: "Dermatologist",
    image: "/placeholder.svg?height=60&width=60",
  },
  {
    id: 2,
    quote:
      "Timely rescued our salon from scheduling chaos! Clients book online, choose stylists with glowing reviews, pre-pay with ease for faster service. Drastically reduced no-shows, staff loves the clear scheduling view. A calm & efficient haven for both clients and stylists!",
    name: "Maria Eden",
    title: "Manager, Street Salon",
    image: "/placeholder.svg?height=60&width=60",
  },
  {
    id: 3,
    quote:
      "Timely simplifies appointments. Patients book online, adjust schedules on their phones, and get timely reminders. Integration with my systems is seamless, enhancing convenience for everyone. Experience Timely now!",
    name: "Jennifer Laurent",
    title: "CEO Amiraal - Legal Stand",
    image: "/placeholder.svg?height=60&width=60",
  },
  {
    id: 4,
    quote:
      "Since implementing Timely, our customer satisfaction has increased by 40%. The automated reminders have cut down no-shows dramatically, and the intuitive interface makes scheduling a breeze for both our staff and clients.",
    name: "Michael Rodriguez",
    title: "Fitness Studio Owner",
    image: "/placeholder.svg?height=60&width=60",
  },
  {
    id: 5,
    quote:
      "Timely transformed how we manage our consulting business. The professional booking page, calendar sync, and client management tools have saved us countless hours. Our clients love the seamless experience!",
    name: "Sarah Johnson",
    title: "Business Consultant",
    image: "/placeholder.svg?height=60&width=60",
  },
]

