"use server";

import { authOptions } from "@/lib/auth";
import prisma from "@/lib/db";
import { nylas } from "@/lib/nylas";
import { eventTypeSchema } from "@/lib/schema";
import { parseWithZod } from "@conform-to/zod";
import { getServerSession } from "next-auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function updateAvailablityAction(formData: FormData) {
  const rawData = Object.fromEntries(formData.entries());
  const availablityData = Object.keys(rawData)
    .filter((key) => key.startsWith("id-"))
    .map((key) => {
      const id = key.replace("id-", "");
      return {
        id,
        isActive: rawData[`isActive-${id}`] === "on",
        fromTime: rawData[`fromTime-${id}`] as string,
        tillTime: rawData[`tillTime-${id}`] as string,
      };
    });
  try {
    await prisma.$transaction(
      availablityData.map((item) =>
        prisma.availability.update({
          where: {
            id: item.id,
          },
          data: {
            isActive: item.isActive,
            fromTime: item.fromTime,
            tillTime: item.tillTime,
          },
        })
      )
    );
    revalidatePath("/dashboard/availablity");
  } catch (error) {
    console.log(error);
  }
}

export async function CreateEventTypeAction(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  prevState: any,
  formData: FormData
) {
  const session = await getServerSession(authOptions);
  if (!session) throw new Error("Not authenticated");
  const submission = parseWithZod(formData, {
    schema: eventTypeSchema,
  });
  if (submission.status != "success") return submission.reply();
  await prisma.eventType.create({
    data: {
      title: submission.value.title,
      duration: submission.value.duration,
      url: submission.value.url,
      description: submission.value.description,
      videoCallSoftware: submission.value.videoCallSoftware,
      userId: session.user?.id,
    },
  });
  return redirect("/meetings");
}

export async function CreateMeetingAction(formData: FormData) {
  const getUserData = await prisma.user.findUnique({
    where: {
      username: formData.get("username") as string,
    },
    select: {
      grantEmail: true,
      grantId: true,
    },
  });
  if (!getUserData) {
    throw new Error("User not found");
  }

  const eventTypeData = await prisma.eventType.findUnique({
    where: {
      id: formData.get("eventTypeId") as string,
    },
    select: {
      title: true,
      description: true,
    },
  });

  const fromTime = formData.get("fromTime") as string;
  const eventDate = formData.get("eventDate") as string;
  const meetingLength = Number(formData.get("meetingLength"));
  const provider = formData.get("provider") as string; // Keeping as-is per your request
  const startDateTime = new Date(`${eventDate}T${fromTime}:00`);
  const endDateTime = new Date(startDateTime.getTime() + meetingLength * 60000);
  const participantEmail = formData.get("email") as string;
  try {
    const calendars = await nylas.calendars.list({
      identifier: getUserData.grantId as string,
    });
    const calendarId =
      calendars.data.find((cal) => cal.isPrimary)?.id || calendars.data[0].id;
    if (!calendarId) {
      throw new Error("No calendar found for this grant");
    }

    const conferencing =
      provider === "Zoom Meeting"
        ? {
            autocreate: { conf_grant_id: getUserData.grantId },
            provider: "Zoom Meeting",
          }
        : {
            autocreate: {},
            provider: "Google Meet", 
          };

    await nylas.events.create({
      identifier: getUserData.grantId as string,
      requestBody: {
        title: eventTypeData?.title,
        description: eventTypeData?.description,
        when: {
          startTime: Math.floor(startDateTime.getTime() / 1000),
          endTime: Math.floor(endDateTime.getTime() / 1000),
        },
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        conferencing:conferencing as any,
        participants: [
          {
            name: formData.get("name") as string,
            email: participantEmail,
            status: "yes",
          },
        ],
      },
      queryParams: {
        calendarId: calendarId,
        notifyParticipants: true,
      },
    });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    throw new Error(error.response?.data || error.message);
  }

  return redirect("/success");
}

export async function CancelMeetingAction(formData: FormData) {
  const session = await getServerSession(authOptions);
  if (!session) throw new Error("Not authenticated");
  const userData = await prisma.user.findUnique({
    where: {
      id: session?.user?.id,
    },
    select: {
      grantEmail: true,
      grantId: true,
    },
  });

  if (!userData) {
    throw new Error("User not found");
  }

 await nylas.events.destroy({
    eventId: formData.get("eventId") as string,
    identifier: userData.grantId as string,
    queryParams: {
      calendarId: userData.grantEmail as string,
    },
  });

  revalidatePath("/dashboard/meetings");
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function EditEventTypeAction(prevState: any, formData: FormData) {
  const session = await getServerSession(authOptions);
  if (!session) throw new Error("Not authenticated");
  const submission = parseWithZod(formData, {
    schema: eventTypeSchema,
  });

  if (submission.status !== "success") {
    return submission.reply();
  }
  await prisma.eventType.update({
    where: {
      id: formData.get("id") as string,
      userId: session.user?.id,
    },
    data: {
      title: submission.value.title,
      duration: submission.value.duration,
      url: submission.value.url,
      description: submission.value.description,
      videoCallSoftware: submission.value.videoCallSoftware,
    },
  });

  return redirect("/dashboard");
}

export async function UpdateEventTypeStatusAction(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  prevState: any,
  {
    eventTypeId,
    isChecked,
  }: {
    eventTypeId: string;
    isChecked: boolean;
  }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) throw new Error("Not authenticated");
    await prisma.eventType.update({
      where: {
        id: eventTypeId,
        userId: session?.user?.id,
      },
      data: {
        active: isChecked,
      },
    });
    revalidatePath("/dashboard");
    return {
      status: "success",
      message: "Event Type status updated!",
    };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error:any) {
    return {
      status: "Error",
      message: error.message||"Something went wrong",
    };
  }
}

export async function DeleteEventTypeAction(formData: FormData) {
  const session = await getServerSession(authOptions);
  if (!session) throw new Error("Not authenticated");
  await prisma.eventType.delete({
    where: {
      id: formData.get("id") as string,
      userId: session.user?.id,
    },
  });
  return redirect("/dashboard");
}
