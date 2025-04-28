"use client";
import * as React from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { signIn } from "next-auth/react";
import { useToast } from "@/hooks/use-toast";
import { changePasswordSchema } from "@/lib/validations/auth";
import { Label } from "../ui/label";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { changePassword } from "@/app/actions/auth";

type FormData = z.infer<typeof changePasswordSchema>;

export function ChangePasswordForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = React.useState<boolean>(false);
  const form = useForm<FormData>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      oldPassword: "",
      newPassword: "",
    },
  });

  async function onSubmit(data: FormData) {
    setIsSubmitting(true);
    try {
      const result = await changePassword(data);
      if (result && result?.success) {
        router.push("/profile");
      }
      if (result?.error) {
        toast({
          title: "Error",
          description: result.error,
          variant: "destructive",
        });
        return;
      }
      toast({
        title: "Success",
        description: "You have been changed.",
      });
      router.push("/profile");

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error:any) {
      toast({
        title: "Error",
        description: error.message||"Invalid credentials. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="mx-auto">
      <div className="w-[22rem] mx-auto sm:mt-1">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <div className="grid gap-2 text-center">
              <h1 className="text-3xl font-bold text-black dark:text-white mb-3">
                Change Password
              </h1>
              <p className="text-balance text-black dark:text-white mb-10">
                Enter your email below to login to your account
              </p>
            </div>
            <div className="grid gap-4 dark:text-white text-muted">
            <div className="grid gap-2">
                <div className="flex items-center">
                  <Label
                    htmlFor="oldPassword"
                    className="text-black dark:text-white"
                  >
                    Old Password
                  </Label>
                 
                </div>
                <FormField
                  name="oldPassword"
                  control={form.control}
                  render={({ field }) => (
                    <FormItem>
                      <Input
                        id="oldPassword"
                        type="oldPassword"
                        placeholder="abc123"
                        className="text-black dark:text-white"
                        {...field}
                      />
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <Link
                    href="/send-forgot-password-mail"
                    className="text-black dark:text-white ml-auto inline-block text-sm underline"
                  >
                    Forgot your password?
                  </Link>
              </div>
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label
                    htmlFor="newPassword"
                    className="text-black dark:text-white"
                  >
                    New Password
                  </Label>
                </div>
                <FormField
                  name="newPassword"
                  control={form.control}
                  render={({ field }) => (
                    <FormItem>
                      <Input
                        id="newPassword"
                        type="password"
                        placeholder="abc123"
                        className="text-black dark:text-white"
                        {...field}
                      />
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Please wait
                  </>
                ) : (
                  "Change"
                )}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}
