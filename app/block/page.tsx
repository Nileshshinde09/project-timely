"use client";
import Link from "next/link";
import { AlertOctagon, Mail, LogOut, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { signOut, useSession } from "next-auth/react";

export default function BlockedPage() {
  const { data, status } = useSession();

  const handleLogout = async () => {
    await signOut({ callbackUrl: "/login" });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/40 p-4">
      <Card className="mx-auto max-w-md shadow-lg">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="rounded-full bg-red-100 p-3">
              <AlertOctagon className="h-8 w-8 text-red-600" />
            </div>
          </div>
          <CardTitle className="text-2xl">Account Blocked</CardTitle>
          <CardDescription className="text-base">
            Your account has been temporarily blocked by an administrator.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-md bg-muted p-4">
            <p className="text-sm text-muted-foreground">
              If you believe this is a mistake or would like to request a review
              of this decision, please contact our support team using one of the
              methods below.
            </p>
          </div>

          <Separator />

          <div className="space-y-4">
            <h3 className="font-medium">Contact Support</h3>

            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-5 w-5 text-muted-foreground" />
              <div>
                <p className="font-medium">Email Support</p>
                <p className="text-sm text-muted-foreground">
                  Send us an email at{" "}
                  <a
                    href="mailto:support@example.com"
                    className="text-primary hover:underline"
                  >
                    support@example.com
                  </a>
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <ArrowRight className="mt-0.5 h-5 w-5 text-muted-foreground" />
              <div>
                <p className="font-medium">Help Center</p>
                <p className="text-sm text-muted-foreground">
                  Visit our{" "}
                  <Link href="/help" className="text-primary hover:underline">
                    Help Center
                  </Link>{" "}
                  for more information about account blocks.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          {status === "authenticated" && (
            <Button
              variant="destructive"
              className="w-full"
              onClick={handleLogout}
            >
              <LogOut className="mr-2 h-4 w-4" />
              Sign Out
            </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}
