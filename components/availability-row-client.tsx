"use client";
import { useState, useEffect } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Clock, CheckCircle2, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export function AvailabilityRowClient({ item, times }:
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  {item:any,times:any}) {
  const [isActive, setIsActive] = useState(item.isActive);
  const [fromTime, setFromTime] = useState(item.fromTime);
  const [tillTime, setTillTime] = useState(item.tillTime);

  // Update active days count when toggling
  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const countElement:any= document.getElementById("active-days-count");
    if (countElement) {
      const currentCount = Number.parseInt(
        countElement?.textContent?.split(" ")[0]
      );
      const newCount = isActive
        ? item.isActive
          ? currentCount
          : currentCount + 1
        : item.isActive
        ? currentCount - 1
        : currentCount;

      countElement.textContent = `${newCount} Active Day${
        newCount !== 1 ? "s" : ""
      }`;
    }
  }, [isActive, item.isActive]);

  return (
    <motion.div
      initial={{ opacity: 0.8 }}
      animate={{
        opacity: 1,
        backgroundColor: isActive ? "var(--muted)" : "transparent",
      }}
      transition={{ duration: 0.3 }}
      className={cn(
        "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 items-center gap-4 p-3 rounded-lg",
        isActive ? "bg-muted" : "bg-transparent"
      )}
    >
      <input type="hidden" name={`id-${item.id}`} value={item.id} />

      <div className="flex items-center gap-x-3">
        <Switch
          name={`isActive-${item.id}`}
          checked={isActive}
          onCheckedChange={(checked) => {
            setIsActive(checked);
          }}
          className="data-[state=checked]:bg-primary"
        />
        <motion.div
          className="flex items-center gap-2"
          animate={{
            x: isActive ? [0, 5, 0] : 0,
          }}
          transition={{ duration: 0.3 }}
        >
          {isActive ? (
            <CheckCircle2 className="h-4 w-4 text-primary" />
          ) : (
            <XCircle className="h-4 w-4 text-muted-foreground" />
          )}
          <p
            className={cn(
              "font-medium transition-colors duration-300",
              isActive ? "text-foreground" : "text-muted-foreground"
            )}
          >
            {item.day}
          </p>
        </motion.div>
      </div>

      <div className="relative">
        <Clock className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
        <Select
          name={`fromTime-${item.id}`}
          value={fromTime}
          onValueChange={setFromTime}
          disabled={!isActive}
        >
          <SelectTrigger
            className={cn(
              "w-full pl-9 transition-all duration-300",
              !isActive && "opacity-60"
            )}
          >
            <SelectValue placeholder="From Time" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {times.map((time:any) => (
                <SelectItem value={time.time} key={time.id}>
                  {time.time}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <div className="relative">
        <Clock className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
        <Select
          name={`tillTime-${item.id}`}
          value={tillTime}
          onValueChange={setTillTime}
          disabled={!isActive}
        >
          <SelectTrigger
            className={cn(
              "w-full pl-9 transition-all duration-300",
              !isActive && "opacity-60"
            )}
          >
            <SelectValue placeholder="Till Time" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {times.map((time:any) => (
                <SelectItem value={time.time} key={time.id}>
                  {time.time}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
    </motion.div>
  );
}
