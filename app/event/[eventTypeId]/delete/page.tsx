import { DeleteEventTypeAction } from "@/app/actions/event";
import { SubmitButton } from "@/components/create-event-submit-button";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";



export default async function DeleteEventType({ params }: { params: Promise<{ eventTypeId: string }> }) {
    const { eventTypeId } = await params;
    return (
        <div className="flex flex-1 items-center justify-center w-full min-h-screen h-full">
            <Card className="max-w-[450px] w-full">
                <CardHeader>
                    <CardTitle>Delete Event Type</CardTitle>
                    <CardDescription>Are you sure you want to delete this event</CardDescription>
                </CardHeader>
                <CardFooter className="w-full flex justify-between">
                    <Button variant='secondary' asChild>
                        <Link href='/dashboard'>Cancel</Link>
                    </Button>
                    <form action={DeleteEventTypeAction}>
                        <input type="hidden" name="id" value={eventTypeId} />
                        <SubmitButton text="Delete Event" variant='destructive' />
                    </form>
                </CardFooter>
            </Card>
        </div>
    )
}