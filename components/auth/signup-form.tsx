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
import { signUp } from "@/app/actions/auth";
import { useToast } from "@/hooks/use-toast";
import { signUpSchema } from "@/lib/validations/auth";
import { Label } from "../ui/label";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import { useDebounce } from "use-debounce";
import axios from "axios";
type FormData = z.infer<typeof signUpSchema>;

export function SignUpForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [username, setUsername] = React.useState<string>("");
  const [usernameMessage, setUsernameMessage] = React.useState<string>("");
  const [isCheckingUsername, setIsCheckingUsername] =
    React.useState<boolean>(false);
  const [password, setPassword] = React.useState<string>("");
  const [confirmPassword, setConfirmPassword] = React.useState<string>("");
  const [debouncedUsername] = useDebounce(username, 300);
  const form = useForm<FormData>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: "",
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });
  React.useEffect(() => {
    const checkUsername = async (username: string) => {
      if (username.length < 3) return;

      try {
        const response = await axios.get(
          `/api/auth/check-username?username=${username}`
        );
        if (response) {
          if (response.data.exists) {
            setUsernameMessage("username already exist");
          } else {
            setUsernameMessage("user name is unique");
          }
        }
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch (error: any) {
        const axiosError = error;
        setUsernameMessage(
          axiosError.response?.data.message ?? "Error checking username"
        );
      } finally {
        setIsCheckingUsername(false);
      }
    };
    checkUsername(debouncedUsername);
  }, [debouncedUsername]);

  async function onSubmit(data: FormData) {
    try {
      const result = await signUp(data);
      if (result.error) {
        toast({
          title: "Error",
          description: result.error,
          variant: "destructive",
        });
        return;
      }

      toast({
        title: "Success",
        description:
          "Your account has been created. Please check your email to verify your account.",
      });

      router.push("/auth/signin");
    } catch (error:any) {
      toast({
        title: "Error",
        description: error.message||"Something went wrong. Please try again.",
        variant: "destructive",
      });
    }
  }

  return (
    <div className="w-full  mx-auto">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="grid gap-2 text-center">
            <h1 className="text-3xl font-bold">Sign Up</h1>
            <p className="text-balance text-black dark:text-white">
              Enter your details below to Sign up
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4  text-black dark:text-white">
            {/* Full Name */}
            <FormField
              name="name"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-black dark:text-white">
                    Full Name
                  </FormLabel>
                  <Input id="name" placeholder="John D'souza" {...field} />
                  <FormMessage />
                </FormItem>
              )}
            />
            {/* Email */}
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
                    placeholder="m@example.com"
                    type="email"
                    {...field}
                  />
                  <FormMessage />
                </FormItem>
              )}
            />
            {/* Username */}
            <FormField
              name="username"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-black dark:text-white">
                    Username
                  </FormLabel>
                  <Input
                    id="username"
                    placeholder="Striver"
                    {...field}
                    onChange={(e) => {
                      field.onChange(e);
                      setUsername(e.target.value);
                    }}
                  />
                  {isCheckingUsername && <Loader2 className="animate-spin" />}
                  {!isCheckingUsername && usernameMessage && (
                    <p
                      className={`text-sm ${
                        usernameMessage === "user name is unique"
                          ? "text-green-500"
                          : "text-red-500"
                      }`}
                    >
                      {usernameMessage}
                    </p>
                  )}
                  <FormMessage />
                </FormItem>
              )}
            />
            {/* Create Password */}
            <FormField
              name="password"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <Label
                    htmlFor="password"
                    className="text-black dark:text-white"
                  >
                    Create Password
                  </Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="abc123"
                    {...field}
                    onChange={(e) => {
                      field.onChange(e);
                      setPassword(e.target.value);
                    }}
                  />
                  <FormMessage />
                </FormItem>
              )}
            />
            {/* Confirm Password */}
            <FormField
              name="confirmPassword"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <Label
                    htmlFor="confirmPassword"
                    className="text-black dark:text-white"
                  >
                    Confirm Password
                  </Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="abc123"
                    {...field}
                    onChange={(e) => {
                      field.onChange(e);
                      setConfirmPassword(e.target.value);
                    }}
                  />
                  {confirmPassword &&
                    password &&
                    confirmPassword !== password && (
                      <p className="text-sm text-red-500">
                        The passwords did not match
                      </p>
                    )}
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          {/* Submit Button */}
          <Button type="submit" className="w-full max-w- mt-3">
            Sign Up
          </Button>
          <div className="mt-4 text-center text-sm">
            Already have an account?{" "}
            <Link href="/auth/signin" className="underline">
              LogIn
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
  );
}
