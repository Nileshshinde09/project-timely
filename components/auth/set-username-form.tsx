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
import { setUsernameToProfile } from "@/app/actions/auth";
import { useToast } from "@/hooks/use-toast";
import { setUsernameSchema } from "@/lib/validations/auth";
import { Loader2 } from "lucide-react";
import { useDebounce } from "use-debounce";
import axios from "axios";

type FormData = z.infer<typeof setUsernameSchema>;

export function SetUsernameForm() {
  const { toast } = useToast();
  const [username, setUsername] = React.useState<string>("");
  const [usernameMessage, setUsernameMessage] = React.useState<string>("");
  const [isCheckingUsername, setIsCheckingUsername] =
    React.useState<boolean>(false);
  const [debouncedUsername] = useDebounce(username, 100);
  const router=useRouter()
  const form = useForm<FormData>({
    resolver: zodResolver(setUsernameSchema),
    defaultValues: {
      username: "",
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
      const result = await setUsernameToProfile(data);
      console.log(result);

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
          "Your username has been set.",
      });
      // signOut({ callbackUrl: "/" })
      router.push("/profile");
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error:any) {
      toast({
        title: "Error",
        description: error.message||"Something went wrong. Please try again.",
        variant: "destructive",
      });
    } 
  }

  return (
    <div className="w-full max-w-sm  mx-auto">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="grid gap-2 text-center">
            <h1 className="text-3xl font-bold">Setup Username</h1>
            <p className="text-balance text-black dark:text-white">
              Enter your unique username, That visible to your clients
            </p>
          </div>
          <div className=" text-black dark:text-white  ">
            {/* Username */}
            <FormField
              name="username"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-black dark:text-white">
                    Username
                  </FormLabel>
                  <div className="flex gap-0 max-w-sm">
                    <div className="w-[10rem] h-9 flex justify-center items-center bg-appPurple border border-border rounded-l-lg">
                      <h1 className="text-appLightWhite font-sans">Timely/@</h1>
                    </div>
                  <Input
                    id="username"
                    placeholder="jhon"
                    className="rounded-r-lg rounded-l-none w-full"
                    {...field}
                    onChange={(e) => {
                      field.onChange(e);
                      setUsername(e.target.value);
                    }}
                    />
                    </div>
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
          </div>
          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full max-w- mt-3"
          >
              Submit
          </Button>
        </form>
      </Form>
    </div>
  );
}
