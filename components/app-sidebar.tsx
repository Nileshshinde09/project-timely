import * as React from "react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import { ScrollArea } from "./ui/scroll-area";
import { BsBoxFill } from "react-icons/bs";
import Link from "next/link";
import { SiGooglemeet } from "react-icons/si";
import { RiVideoAddFill } from "react-icons/ri";
import { SlCalender } from "react-icons/sl";
import { ImProfile } from "react-icons/im";
const data = {
  navMain: [
    {
      title: "Getting Started",
      url: "#",
      items: [
        {
          title: "Create Event/Meeting",
          url: "/dashboard",
          icon: () => (
            <RiVideoAddFill className="fill-appPurple transition-colors" />
          ),
        },
        {
          title: "Availability",
          url: "/dashboard/availability",
          icon: () => (
            <SlCalender className=" fill-appPurple transition-colors" />
          ),
        },
        {
          title: "Meetings",
          url: "/dashboard/meetings",
          icon: () => (
            <SiGooglemeet className=" fill-appPurple transition-colors" />
          ),
        },
        {
          title: "Profile",
          url: "/profile",
          icon: () => (
            <ImProfile className=" fill-appPurple transition-colors" />
          ),
        },
      ],
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar variant="floating" className="dark:bg-appBlack" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link href="/">
                <div className="flex aspect-square size-10 items-center justify-center rounded-lg bg-appPurple text-sidebar-primary-foreground">
                  <div className="h-10 w-10 flex items-center justify-center">
                    <BsBoxFill size={30} className="" />
                  </div>
                </div>
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="font-semibold">Timely</span>
                  <span className="">Your go to event sheduler</span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent className="overflow-hidden">
        <SidebarGroup>
          <ScrollArea className="h-screen">
            <SidebarMenu className="gap-2">
              {data.navMain.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <a href={item.url} className="font-medium">
                      {item.title}
                    </a>
                  </SidebarMenuButton>
                  {item.items?.length ? (
                    <SidebarMenuSub className="ml-0 border-l-0 px-1.5">
                      {item.items.map((item) => (
                        <SidebarMenuSubItem key={item.title}>
                          <SidebarMenuSubButton asChild>
                            <Link href={item.url}>
                              {item.icon && <item.icon />} {item.title}
                            </Link>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      ))}
                    </SidebarMenuSub>
                  ) : null}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </ScrollArea>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
