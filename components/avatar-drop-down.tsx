import React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { signOut } from "next-auth/react";
import { authOptions } from "@/lib/auth";
import { getServerSession } from "next-auth";
import { ModeToggle } from "./ui/toggle-mode";
export async function AvatarDropDown(){
    const session = await getServerSession(authOptions);
    const handleLogout = async () => {
    "use server";
    await signOut();
  };
  return (
    <div className="w-fit cursor-pointer">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Avatar className="border-2 ">
            <AvatarImage src={session?.user?.image||"https://github.com/shadcn.png"} alt="@shadcn" />
            <AvatarFallback>{session?.user?.name?.split(" ")[0][0]||"CN"}</AvatarFallback>
          </Avatar>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="text-center">
          <DropdownMenuLabel className="text-appLightWhite">My Account</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild >
            <Link href="/" className="text-appPurple">Home</Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild >
            <Link href="/profile" className="text-appPurple">Profile</Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator className="w-[95%] opacity-75 mx-auto" />
          <DropdownMenuItem asChild >
            <ModeToggle className="text-appPurple w-full border-none"/>
          </DropdownMenuItem>
          <DropdownMenuSeparator className="w-[95%] opacity-75 mx-auto" />
          <DropdownMenuItem onClick={handleLogout} className="text-red-600 text-center bg-red-500/20">
          <p className="w-full text-center">
          Logout
          </p>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default AvatarDropDown;
