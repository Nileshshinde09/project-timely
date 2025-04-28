"use client";
import React from "react";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";
import AppLogo from "../app-logo";
import { useRouter } from "next/navigation";
import { ModeToggle } from "../ui/toggle-mode";
import { useAppSelector } from "@/store/hooks";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

const NavBar = ({ className }: { className?: string }) => {
  const router = useRouter();
  const user = useAppSelector((state) => state.user.userData);
  const AuthState = useAppSelector((state) => state.user.status);
  const navHandler = (link: string) => {
    router.push(link);
  };
  return (
    <nav
      className={cn(
        "flex items-center justify-between w-full max-w-7xl my-5 text-appWhite",
        className
      )}
    >
      <div className="flex gap-1 items-center">
        <AppLogo />
      </div>
      {!AuthState ? (
        <div className="flex gap-5">
          <ModeToggle className="dark" />
          <Button
            onClick={() => navHandler("/auth/signin")}
            className="rounded-3xl text-md w-24 h-10 border border-appLightWhite/20 bg-appBlack hover:bg-appBlack text-appLightWhite hover:text-appLightWhite/80"
          >
            Login
          </Button>
          <Button
            onClick={() => navHandler("/auth/signup")}
            className="rounded-3xl text-appLightWhite text-md w-24 h-10 bg-appPurple hover:bg-appPurple/90 border border-appPurple"
          >
            Sign Up
          </Button>
        </div>
      ) : (
        <div className="w-fit cursor-pointer">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Avatar className="border-2 size-10">
                <AvatarImage
                  src={user?.image || "https://github.com/shadcn.png"}
                  alt="@shadcn"
                />
                <AvatarFallback>
                  {user?.name?.split(" ")[0][0] || "CN"}
                </AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="text-center">
              <DropdownMenuLabel className="dark:text-appLightWhite">
                My Account
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link className="text-appPurple" href="/profile">Profile</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link className="text-appPurple" href="/dashboard">Dashboard</Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator className="w-[95%] opacity-75 mx-auto" />
              <DropdownMenuItem asChild>
                <ModeToggle className="w-full border-none" />
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      )}
    </nav>
  );
};

export default NavBar;
