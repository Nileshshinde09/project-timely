import { z } from "zod";

export const eventTypeSchema = z.object({
    title: z.string().min(3).max(150),
    duration: z.number().min(15).max(60),
    url: z.string().min(3).max(150),
    description: z.string().min(3).max(300),
    videoCallSoftware: z.string().min(3)
})

export const resetPasswordSchema = z
.object({
  createPassword: z
    .string()
    .min(6, { message: "Password must be at least 6 characters" }),
  confirmPassword: z
    .string()
    .min(6, { message: "Password must be at least 6 characters" }),
  id:z.string().optional()
})
.superRefine(({ confirmPassword, createPassword }, ctx) => {
  if (confirmPassword !== createPassword) {
    ctx.addIssue({
      code: "custom",
      message: "The passwords did not match",
    });
  }
});

export const forgotPasswordEmailSchema = z.object({email: z.string().email({ message: 'Invalid email address' })})

export const otpSchema = z.object({
    otp: z.string().min(6, {
      message: "Your one-time password must be 6 characters.",
    }),
    token:z.string().optional()
  })
