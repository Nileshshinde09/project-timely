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
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { OAuthButtons } from "@/components/auth/oauth-buttons";
import { signIn } from "next-auth/react";
import { useToast } from "@/hooks/use-toast";
import { signInSchema } from "@/lib/validations/auth";
import { Label } from "../ui/label";
import Link from "next/link";
import { Loader2 } from "lucide-react";

type FormData = z.infer<typeof signInSchema>;

export function SignInForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = React.useState<boolean>(false);
  const form = useForm<FormData>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(data: FormData) {
    setIsSubmitting(true);
    try {
      
      const result = await signIn("credentials", data);
      if (result && result.ok) {
        router.push("/dashboard");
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
        description: "You have been signed in.",
      });

      router.push("/dashboard");
      router.refresh();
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
              <h1 className="text-3xl font-bold text-black dark:text-white">
                Sign In
              </h1>
              <p className="text-balance text-black dark:text-white">
                Enter your email below to login to your account
              </p>
            </div>
            <div className="grid gap-4 dark:text-white text-muted">
              <div className="grid gap-2">
                <FormField
                  name="email"
                  control={form.control}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-black dark:text-white">
                        Email
                      </FormLabel>
                      <Input
                        id="email"
                        type="email"
                        placeholder="m@example.com"
                        className="text-black dark:text-white"
                        {...field}
                      />
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label
                    htmlFor="password"
                    className="text-black dark:text-white"
                  >
                    Password
                  </Label>
                  <Link
                    href="/send-forgot-password-mail"
                    className="text-black dark:text-white ml-auto inline-block text-sm underline"
                  >
                    Forgot your password?
                  </Link>
                </div>
                <FormField
                  name="password"
                  control={form.control}
                  render={({ field }) => (
                    <FormItem>
                      <Input
                        id="password"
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
                  "Login"
                )}
              </Button>
            </div>
            <div className="mt-4 text-center text-sm text-black dark:text-white">
              Don&apos;t have an account?{" "}
              <Link href="/auth/signup" className="underline">
                Sign up
              </Link>
            </div>
          </form>
          <div className="relative space-y-3">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">
                Or continue with
              </span>
            </div>
          </div>
          <OAuthButtons />
        </Form>
      </div>
    </div>
  );
}
