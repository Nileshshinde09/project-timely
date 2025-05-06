"use server";
import prisma from "@/lib/db";
import { notFound } from "next/navigation";

export type ExtendedUserData = {
  id: string;
  name: string | null;
  username: string | null;
  email: string;
  emailVerified: Date | null;
  grantId: string | null;
  grantEmail: string | null;
  image: string | null;
  isOAuth: boolean;
  isAdmin: boolean;
};
class UserNotFoundError extends Error {
  constructor() {
    super("User not found");
    this.name = "UserNotFoundError";
  }
}
export const getUserData = async (id: string): Promise<ExtendedUserData|null> => {
  const userData = await prisma.user.findUnique({
    where: {
      id: id,
    },
    select: {
      id: true,
      username: true,
      email: true,
      image: true,
      name: true,
      emailVerified: true,
      grantId: true,
      grantEmail: true,
      password: true, 
      isAdmin: true,
      isBlocked:true
    },
  });

  if (!userData) {
    return null;
  }

  const { password, ...rest } = userData;

  return {
    ...rest,
    isOAuth: !password, 
  };
};
