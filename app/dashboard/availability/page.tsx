import { updateAvailablityAction } from "@/app/actions/event";
import { SubmitButton } from "@/components/create-event-submit-button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Calendar, Sparkles } from "lucide-react";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/db";
import { times } from "@/lib/time";
import { getServerSession } from "next-auth";
import { notFound } from "next/navigation";
import { AvailabilityRowClient } from "@/components/availability-row-client";

async function getData(userId: string) {
  const data = await prisma.availability.findMany({
    where: {
      userId: userId,
    },
    orderBy: {
      day: "asc",
    },
  });

  if (!data) {
    return notFound();
  }

  return data;
}

export default async function AvailablityRoute() {
  const session = await getServerSession(authOptions);
  if (!session) return null;
  const data = await getData(session.user?.id as string);

  // Group days into weekdays and weekend for better organization
  const weekdays = data.filter((item) =>
    ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].includes(item.day)
  );

  const weekend = data.filter((item) =>
    ["Saturday", "Sunday"].includes(item.day)
  );

  // Calculate active days count
  const activeDaysCount = data.filter((item) => item.isActive).length;
  console.log("availability",data)
  return (
    <Card className="shadow-lg border-t-4 border-t-primary transition-all duration-300 hover:shadow-xl">
      <CardHeader className="pb-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <CardTitle className="text-2xl font-bold">
                Availability Settings
              </CardTitle>
              <Sparkles className="h-5 w-5 text-primary animate-pulse" />
            </div>
            <CardDescription className="mt-2">
              Configure when you're available for meetings and events
            </CardDescription>
          </div>
          <Badge
            variant="outline"
            className="px-3 py-1.5 flex items-center gap-2 self-start sm:self-auto bg-primary/5 border-primary/20"
          >
            <Calendar className="h-4 w-4 text-primary" />
            <span id="active-days-count">
              {activeDaysCount} Active Day{activeDaysCount !== 1 ? "s" : ""}
            </span>
          </Badge>
        </div>
        <Separator className="mt-4" />
      </CardHeader>

      <form action={updateAvailablityAction}>
        <CardContent className="space-y-6 pt-4">
          {/* Weekdays Section */}
          <div className="rounded-lg border p-4 bg-card">
            <h3 className="text-sm font-medium text-muted-foreground mb-4 flex items-center">
              <Badge variant="secondary" className="mr-2">
                Weekdays
              </Badge>
              Working Hours
            </h3>
            <div className="space-y-3">
              {weekdays.map((item) => (
                <AvailabilityRowClient
                  key={item.id}
                  item={item}
                  times={times}
                />
              ))}
            </div>
          </div>

          {/* Weekend Section */}
          <div className="rounded-lg border p-4 bg-card">
            <h3 className="text-sm font-medium text-muted-foreground mb-4 flex items-center">
              <Badge variant="secondary" className="mr-2">
                Weekend
              </Badge>
              Availability
            </h3>
            <div className="space-y-3">
              {weekend.map((item) => (
                <AvailabilityRowClient
                  key={item.id}
                  item={item}
                  times={times}
                />
              ))}
            </div>
          </div>
        </CardContent>

        <CardFooter className="flex justify-end border-t pt-6">
          <SubmitButton text="Save Availability" />
        </CardFooter>
      </form>
    </Card>
  );
}
