"use client"
import type React from "react"
import { useState } from "react"
import { Modal, ModalBody, ModalContent, ModalTrigger } from "./ui/animated-modal"
import { cn } from "@/lib/utils"
import { SubmitButton } from "./create-event-submit-button"
import { Button } from "./ui/button"
import { CardContent, CardFooter } from "./ui/card"
import { Label } from "./ui/label"
import { Input } from "./ui/input"
import { Textarea } from "./ui/textarea"
import { eventTypeSchema } from "@/lib/schema"
import { useForm } from "@conform-to/react"
import { parseWithZod } from "@conform-to/zod"
import { CreateEventTypeAction } from "@/app/actions/event"
import { useFormState } from "react-dom"
type VideoCallProvider = "Zoom Meeting" | "Google Meet" | "Microsoft Teams"
export default function CreateEventForm({
  className,
  children,
}: {
  className?: string
  children?: React.ReactNode
}) {
  const [activePlatform, setActivePlatform] = useState<VideoCallProvider>("Google Meet")
  const [lastResult, action] = useFormState(CreateEventTypeAction, undefined)
  const [form, fields] = useForm({
    lastResult,
    onValidate({ formData }) {
      return parseWithZod(formData, {
        schema: eventTypeSchema,
      })
    },
    shouldValidate: "onBlur",
    shouldRevalidate: "onInput",
  })
  return (
    <div className={cn("w-full h-full flex items-center justify-center", className)}>
      <Modal >
        <ModalTrigger className="bg-black cursor-none dark:bg-white dark:text-black text-white flex justify-center group/modal-btn">
          {children}
        </ModalTrigger>
        <ModalBody className="h-full">
          <ModalContent>
            <h4 className="text-lg md:text-2xl text-neutral-600 dark:text-neutral-100 font-bold text-center mb-2">
              Add new{" "}
              <span className="px-1 py-0.5 rounded-md bg-gray-100 dark:bg-neutral-800 dark:border-neutral-700 border border-gray-200">
                appointment
              </span>{" "}
              now!
            </h4>
            <p className="text-center mb-4">Create a new appointment type that allows people to book your time.</p>
            <form id={form.id} onSubmit={form.onSubmit} action={action} noValidate>
              <CardContent className="grid gap-y-5">
                <div className="flex flex-col gap-y-2">
                  <Label>Title</Label>
                  <Input
                    className="cursor-none"
                    name={fields.title.name}
                    key={fields.title.key}
                    defaultValue={fields.title.initialValue}
                    placeholder="30 Minute meeting"
                  />
                  <p className="text-red-500 text-sm">{fields.title.errors}</p>
                </div>
                <div className="flex flex-col gap-y-2">
                  <Label>URL Slug</Label>
                  <div className="flex rounded-md">
                    <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-muted bg-muted text-sm text-muted-foreground">
                      Timely.com/
                    </span>
                    <Input
                      name={fields.url.name}
                      key={fields.url.key}
                      defaultValue={fields.url.initialValue}
                      className="rounded-r-md cursor-none"
                      placeholder="Example-url-1"
                    />
                  </div>
                  <p className="text-red-500 text-sm">{fields.url.errors}</p>
                </div>
                <div className="flex flex-col gap-y-2">
                  <Label>Description</Label>
                  <Textarea
                    className="cursor-none"
                    name={fields.description.name}
                    key={fields.description.key}
                    defaultValue={fields.description.initialValue}
                    placeholder="Meet me in this meeting to meet me!"
                  />
                  <p className="text-red-500 text-sm">{fields.description.errors}</p>
                </div>
                <div className="flex flex-col gap-y-2">
                  <Label>Duration</Label>
                  <div className="grid grid-cols-4 gap-2">
                    {[15, 30, 45, 60].map((duration) => (
                      <div key={duration} className="relative">
                        <input
                          type="radio"
                          id={`duration-${duration}`}
                          name={fields.duration.name}
                          value={duration.toString()}
                          defaultChecked={
                            fields.duration.initialValue === duration.toString() ||
                            (!fields.duration.initialValue && duration === 30)
                          }
                          className="peer sr-only"
                        />
                        <label
                          htmlFor={`duration-${duration}`}
                          className="flex cursor-pointer items-center justify-center rounded-md border border-muted bg-popover px-3 py-2 text-sm font-medium ring-offset-background peer-checked:bg-secondary peer-checked:text-secondary-foreground peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-ring peer-focus:ring-offset-2"
                        >
                          {duration === 60 ? "1 hour" : `${duration} mins`}
                        </label>
                      </div>
                    ))}
                  </div>
                  <p className="text-red-500 text-sm">{fields.duration.errors}</p>
                </div>
                <div className="grid gap-y-2">
                  <Label>Video Call Provider</Label>
                  <input type="hidden" name={fields.videoCallSoftware.name} value={activePlatform} />
                  {/* <ButtonGroup> */}
                    {/* <Button
                      onClick={() => setActivePlatform("Zoom Meeting")}
                      className="w-full cursor-none"
                      variant={activePlatform === "Zoom Meeting" ? "secondary" : "outline"}
                      type="button"
                    >
                      Zoom
                    </Button> */}
                    <Button
                      onClick={() => setActivePlatform("Google Meet")}
                      className="w-full cursor-none"
                      variant={activePlatform === "Google Meet" ? "secondary" : "outline"}
                      type="button"
                    >
                      Google Meet
                    </Button>
                    {/* <Button
                      onClick={() => setActivePlatform("Microsoft Teams")}
                      className="w-full cursor-none"
                      variant={activePlatform === "Microsoft Teams" ? "secondary" : "outline"}
                      type="button"
                    >
                      Microsoft Teams
                    </Button> */}
                  {/* </ButtonGroup> */}
                  <p className="text-red-500 text-sm">{fields.videoCallSoftware.errors}</p>
                </div>
              </CardContent>
              <CardFooter className="w-full flex justify-end">
                <SubmitButton className="cursor-none" text="Create Event Type" />
              </CardFooter>
            </form>
          </ModalContent>
        </ModalBody>
      </Modal>
    </div>
  )
}

