"use client";
import React, { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Label } from "@radix-ui/react-label";
import { useForm, SubmitHandler } from "react-hook-form";
import { Loader2 } from "lucide-react";
import {
  Form,
  FormField,
  FormItem,
  FormMessage,
} from "../../components/ui/form";
import { Button } from "../../components/ui/button";
import { useToast } from "../../hooks/use-toast";
import { Input } from "../../components/ui/input";
import z from "zod";
import axios from "axios";
import { resetPassword } from "@/app/actions/auth";
import { resetPasswordSchema } from "@/lib/schema";
import { useRouter } from "next/navigation";
interface ResetForgotPasswordProps {
  id: string;
}
const ResetForgotPassword: React.FC<ResetForgotPasswordProps> = ({ id }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createPassword, setCreatePassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [isPageVerificationChecking, setIsCheckingUsername] = useState(false);
  const [pageVerification, setPageVerification] = useState<boolean>(false);
  const { toast } = useToast();
  const router = useRouter();
  interface ResetPasswordSchemaType {
    createPassword: string;
    confirmPassword: string;
    id?:string;
  }
  useEffect(() => {
    if(pageVerification) return;
    (async () => {
      try {
        setIsCheckingUsername(true);
        if (id) {
          const response = await axios.get(
            `/api/auth/reset-forgot-password-page-varification?id=${id}`
          );
          if (response) {
            if (response.data.exists) {
              setPageVerification(true);
            }
          }
        }
      } catch (error) {
        console.error(error || "Something went wrong while checking id");
      } finally {
        setIsCheckingUsername(false);
      }
    })();
  },[]);


  // React Hook Form setup with Zod schema validation
  const form = useForm<ResetPasswordSchemaType>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      createPassword: "",
      confirmPassword: "",
    },
  });

  // Submit handler
  const onSubmit: SubmitHandler<ResetPasswordSchemaType> = async (data) => {
    const { confirmPassword } = data;
    setIsSubmitting(true);
    try {
      if (!confirmPassword) {
        return;
      }
      data.id=id
      const response = await resetPassword(data);
      if (response.success) {
          toast({
              title: 'Success',
              description: response.message,
          });
          router.push("/auth/signin");
      }else{
        toast({
            title: 'Error',
            description: response.message,
            variant: "destructive",
        });
      }
    } catch (error: any) {
      console.error("Error during resetting password:", error);
      const errorMessage =
        error.response?.data.message || "Failed to reset password";
      toast({
        title: "Reset Password Failed!",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!pageVerification) {
    return <h1>Page Not Verified</h1>;
  }
  if (isPageVerificationChecking) {
    <h1>Loading...</h1>;
  }
  return (
    <div className="lg:p-8">
      <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[450px]">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <div className="grid gap-2 text-center">
              <h1 className="text-3xl font-bold">Reset Password</h1>
              <p className="text-muted dark:text-muted-foreground">
                Create New Password
              </p>
            </div>
            <div className="grid gap-4 dark:text-white text-muted">
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="createPassword">Create Password</Label>
                </div>
                <FormField
                  name="createPassword"
                  control={form.control}
                  render={({ field }) => (
                    <FormItem>
                      <Input
                        id="createPassword"
                        type="password"
                        placeholder="password"
                        {...field}
                        onChange={(e) => {
                          field.onChange(e);
                          setCreatePassword(e.target.value);
                        }}
                      />
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                </div>
                <FormField
                  name="confirmPassword"
                  control={form.control}
                  render={({ field }) => (
                    <FormItem>
                      <Input
                        id="confirmPassword"
                        type="password"
                        placeholder="password"
                        {...field}
                        onChange={(e) => {
                          field.onChange(e);
                          setConfirmPassword(e.target.value);
                        }}
                      />
                      <FormMessage />
                      {confirmPassword &&
                      createPassword &&
                      confirmPassword !== createPassword ? (
                        <p className="text-sm text-red-500">
                          The passwords did not match
                        </p>
                      ) : null}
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
                  "Submit"
                )}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
};

export default ResetForgotPassword;
