
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { BsBoxFill } from "react-icons/bs";

export default function AppLogo({ className }: { className?: string }) {
  return (
    <div className={cn("dark flex items-center space-x-2", className)}>
      <motion.div
        className="h-10 w-10 flex items-center justify-center"
        whileHover={{ scale: 1.1, rotate: 5 }}
        animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <BsBoxFill size={40} className="" />
      </motion.div>
      <motion.h1 className="font-sans text-2xl">Timely</motion.h1>
    </div>
  );
}
