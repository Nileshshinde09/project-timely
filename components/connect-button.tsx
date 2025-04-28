"use client";

import React from "react";
import { useRouter } from "next/navigation";
export function ConnectButton() {
  const router=useRouter()
  return (
    <button 
      onClick={() =>router.push("/api/auth")} 
      className="hover:bg-muted border px-4 py-1 mx-auto rounded-lg border-gray-500 text-gray-300"
    >
      Connect
    </button>
  );
}