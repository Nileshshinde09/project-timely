"use server";

import { signIn as nextAuthSignIn } from "next-auth/react";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"
import {
  changePasswordSchema,
  setUsernameSchema,
  signInSchema,
  signUpSchema,
} from "@/lib/validations/auth";
import { z } from "zod";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import prisma from "@/lib/db";
import { forgotPasswordEmailSchema, otpSchema } from "@/lib/schema";
import { sendMail } from "@/lib/mail";
import { ForgotPasswordTemplate, VerifyOTPEmailTemplate } from "@/lib/email-templates/verify-email";
import { resetPasswordSchema } from "@/lib/schema";

export async function signUp(data: z.infer<typeof signUpSchema>) {
  try {
    const validatedData = signUpSchema.parse(data);
    // Check if user already exists
    const existingUserByEmail = await prisma.user.findUnique({
      where: { email: validatedData.email },
    });

    if (existingUserByEmail) {
      return { error: "A user with this email already exists" };
    }

    const existingUserByUsername = await prisma.user.findUnique({
      where: { username: validatedData.username },
    });

    if (existingUserByUsername) {
      return { error: "A user with this username already exists" };
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(
      validatedData.password,
      Number(process.env.PASSWORD_HASH_SALT_TOKEN) as number
    );

    // Create user
    const user = await prisma.user.create({
      data: {
        name: validatedData.name,
        username: validatedData.username,
        email: validatedData.email,
        password: hashedPassword,
      },
    });
    await prisma.user.update({
      where: {
        id: user?.id,
      },
      data: {
        username: validatedData.username,
        name: user.name,
        availability: {
          createMany: {
            data: [
              {
                day: "Monday",
                fromTime: "08:00",
                tillTime: "18:00",
              },
              {
                day: "Tuesday",
                fromTime: "08:00",
                tillTime: "18:00",
              },
              {
                day: "Wednesday",
                fromTime: "08:00",
                tillTime: "18:00",
              },
              {
                day: "Thursday",
                fromTime: "08:00",
                tillTime: "18:00",
              },
              {
                day: "Friday",
                fromTime: "08:00",
                tillTime: "18:00",
              },
              {
                day: "Saturday",
                fromTime: "08:00",
                tillTime: "18:00",
              },
              {
                day: "Sunday",
                fromTime: "08:00",
                tillTime: "18:00",
              },
            ],
          },
        },
      },
    });
    return { success: true, userId: user.id };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { error: error.errors[0].message };
    }

    return { error: "An unexpected error occurred. Please try again." };
  }
}
export async function sendForgotPasswordMail(
  data: z.infer<typeof forgotPasswordEmailSchema>
) {
  try {
    const validatedData = forgotPasswordEmailSchema.parse(data);
    const user = await prisma.user.findUnique({
      where: { email: validatedData.email },
    });
    if (!user) {
      return {
        success: false,
        error: "A user with this email does not exists",
      };
    }

    try {
      
      await sendMail({
        senderEmail: "onboarding@resend.dev",
        recieverEmail: validatedData.email,
        subject: "Reset Password Email",
        body: ForgotPasswordTemplate({
          firstName: user.name as string,
          resetLink: `${process.env.NEXT_HOST_URL}/auth/reset-forgot-password/${user.id}`,
        }),
      });
      return { success: true, message: "Email sent successfully" };
    } catch (error) {
      return {
        success: false,
        error: "An unexpected error occurred. Please try again.",
      };
    }
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { error: error.errors[0].message };
    }

    return { error: "An unexpected error occurred. Please try again." };
  }
}
export async function signIn(data: z.infer<typeof signInSchema>) {
  try {
    const validatedData = signInSchema.parse(data);

    const user = await nextAuthSignIn("credentials", {
      email: validatedData.email,
      password: validatedData.password,
      redirect: false,
    });

    return { success: true, user };
  } catch (error) {
    // Handle different types of errors without using AuthError
    if (error instanceof Error) {
      if (error.message.includes("CredentialsSignin")) {
        return { error: "Invalid credentials" };
      }
      return { error: "An error occurred during sign in" };
    }

    if (error instanceof z.ZodError) {
      return { error: error.errors[0].message };
    }

    return { error: "An unexpected error occurred. Please try again." };
  }
}

export async function setUsernameToProfile(
  data: z.infer<typeof setUsernameSchema>
) {
  let onboardingFlag = false;
  try {
    const validatedData = setUsernameSchema.parse(data);
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return {
        success: false,
        error: "You must be logged in to change your username.",
      };
    }
    if (!validatedData.username) {
      return { success: false, error: "You must provide a username." };
    }
    const isUsernamePresentOnProfile = await prisma.user.findUnique({
      where: { id: session?.user?.id },
      select: {
        username: true,
      },
    });
    if (!isUsernamePresentOnProfile?.username) {
      onboardingFlag = true;
    }

    // Check if the username is already taken
    const existingUserByUsername = await prisma.user.findUnique({
      where: { username: validatedData.username },
    });

    if (
      existingUserByUsername &&
      existingUserByUsername.id !== session?.user?.id
    ) {
      return { error: "This username is already taken" };
    }

    // Update the user's username and select only specific fields
    const user = await prisma.user.update({
      where: { id: session?.user?.id },
      data: { username: validatedData.username },
      select: {
        id: true,
        username: true,
        email: true,
        name: true,
      },
    });
    if (onboardingFlag) {
      await prisma.user.update({
        where: {
          id: session.user?.id,
        },
        data: {
          username: validatedData.username,
          name: user.name,
          availability: {
            createMany: {
              data: [
                {
                  day: "Monday",
                  fromTime: "08:00",
                  tillTime: "18:00",
                },
                {
                  day: "Tuesday",
                  fromTime: "08:00",
                  tillTime: "18:00",
                },
                {
                  day: "Wednesday",
                  fromTime: "08:00",
                  tillTime: "18:00",
                },
                {
                  day: "Thursday",
                  fromTime: "08:00",
                  tillTime: "18:00",
                },
                {
                  day: "Friday",
                  fromTime: "08:00",
                  tillTime: "18:00",
                },
                {
                  day: "Saturday",
                  fromTime: "08:00",
                  tillTime: "18:00",
                },
                {
                  day: "Sunday",
                  fromTime: "08:00",
                  tillTime: "18:00",
                },
              ],
            },
          },
        },
      });
      revalidatePath("/dashboard/availability");
    }
    revalidatePath("/profile");
    revalidatePath("/");
    return { success: true, username: user.username };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { error: error.errors[0].message };
    }

    return { error: "An unexpected error occurred. Please try again." };
  }
}


export async function resetPassword(
  data:z.infer<typeof resetPasswordSchema>
) {

    const validatedData = resetPasswordSchema.parse(data);
    if(!validatedData?.id){
      return { success:false,error: "Invalid user ID" };
    }
    const user = await prisma.user.findUnique({
      where: { id: data.id },
    })
    if(!user) return { success:false,error: "User not found" };

    const hashedPassword = await bcrypt.hash(validatedData.confirmPassword, 10);
    await prisma.user.update({
      where: { id: data.id },
      data: { password: hashedPassword },
    });
    return { success: true, message: "Password reset successfully" };
}
export async function changePassword(
  data: z.infer<typeof changePasswordSchema>
) {
  try {
    const validatedData = changePasswordSchema.parse(data);
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return {
        success: false,
        error: "You must be logged in to change your password.",
      };
    }
    const user = await prisma.user.findUnique({
      where: { id: session?.user?.id },
      select: {
        password: true,
      },
    });
    const hashedPassword = await bcrypt.hash(validatedData.newPassword, 10);
    if (!user?.password) throw new Error("Password not found in database.");
    const isMatched = await bcrypt.compare(
      validatedData.oldPassword,
      user?.password
    );
    if (!isMatched)
      return { success: false, error: "Old password is incorrect." };
    await prisma.user.update({
      where: { id: session?.user?.id },
      data: { password: hashedPassword },
    });
    return { success: true, message: "Password changed successfully" };
  } catch (error) {
    if (error instanceof Error) {
      return { error: "An error occurred during password change" };
    }

    if (error instanceof z.ZodError) {
      return { error: error.errors[0].message };
    }

    return { error: "An unexpected error occurred. Please try again." };
  }
}

// Generate OTP and sign JWT
export async function sendOtp() {
  const session=await getServerSession(authOptions);
  if(!session?.user){
    return {success:false,error:'You must be logged in to send OTP.'};
  }
  if(session?.user?.emailVerified){
    return {success:false,error:'Your email has already been verified.'};
  }
  const otp = Math.floor(100000 + Math.random() * 900000).toString(); // 6-digit OTP
  const token = jwt.sign({ otp }, process.env.OTP_VERIFICATION_SECRET_TOKEN as string, { expiresIn: '10m' }); // OTP valid for 5 mins
  console.log(otp)
  try {
    await sendMail({
      recieverEmail: session.user.email as string,
      subject: "OTP Verification",
      body: VerifyOTPEmailTemplate({
        otp: otp as string,
        firstName: session.user.name as string,
      }),
    })
  } catch (error:any) {
    return {success:false,error:error.message||"Something went wrong while sending OTP verfication email."};
  }
  return { success: true, token,message:"Email with OTP sent successfully" };
}

// Verify OTP using token
export async function verifyOtp(data:z.infer<typeof otpSchema>) {
  try {
    const session=await getServerSession(authOptions);
    if(!session?.user){
      return{success:false,error:'You must be logged in to verify OTP.'};
    }
    const validatedData = otpSchema.parse(data);
    
    const { otp, token } = validatedData;
    const decoded=await jwt.verify(token as string, process.env.OTP_VERIFICATION_SECRET_TOKEN as string);
    console.log("decoded",decoded)
    console.log("otp",otp)
    //@ts-ignore
    if (decoded?.otp === otp) {
      await prisma.user.update({
        where: { id: session.user.id },
        data: { emailVerified: new Date().toISOString() },
      });
      revalidatePath("/");
      return { success: true, message: 'OTP verified successfully!' };
    } else {
      return { success: false, message: 'Invalid OTP' };
    }
  } catch (err) {
    return { success: false, message: 'OTP expired or invalid token' };
  }
}