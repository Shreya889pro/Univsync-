"use client"

import * as React from "react"
import {
  AudioWaveform,
  BookOpen,
  Bot,
  Command,
  Frame,
  GalleryVerticalEnd,
  Map,
  PieChart,
  Settings2,
  SquareTerminal,
  FolderKanban,
  ClipboardCheck
} from "lucide-react"

import { NavMain } from "@/components/nav-main"
import { NavProjects } from "@/components/nav-projects"
import { NavUser } from "@/components/nav-user"
import { TeamSwitcher } from "@/components/team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"

// This is sample data.
const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  teams: [
    {
      name: "Acme Inc",
      logo: GalleryVerticalEnd,
      plan: "Enterprise",
    },
    {
      name: "Acme Corp.",
      logo: AudioWaveform,
      plan: "Startup",
    },
    {
      name: "Evil Corp.",
      logo: Command,
      plan: "Free",
    },
  ],
  navMain: [
    {
      title: "Dashboard",
      url: "#",
      icon: SquareTerminal,
      isActive: true,
     
    },
    {
      title: "Resume Builder",
      url: "#",
      icon: Bot,
      items: [
        {
          title: "Build Resume",
          url: "#",
        },
        {
          title: "Check ATS Score",
          url: "#",
        },
       
      ],
    },
    {
      title: "Career Hub",
      url: "#",
      icon: BookOpen,
      items: [
        {
          title: "Job Listings",
          url: "#",
        },
        {
          title: "Interview Prep",
          url: "#",
        },
        {
          title: "Networking",
          url: "#",
        },
      
      ],
    },
    {
      title: "Moc Tests",
      url: "#",
      icon: ClipboardCheck,
      items: [
        {
          title: "Available Tests",
          url: "#",
        },
        {
          title: "Upcoming tests",
          url: "#",
        },
        {
          title: "Results",
          url: "#",
        },
      
      ],
    },
    {
      title: "My Projects",
      url: "#",
      icon: FolderKanban,
      items: [
        {
          title: "All Projects",
          url: "#",
        },
        {
          title: "In Progress",
          url: "#",
        },
        {
          title: "Completed",
          url: "#",
        },

      ],
    },
  ],
  projects: [
    {
      name: "Feed",
      url: "#",
      icon: Frame,
    },
    {
      name: "Showcase Projects",
      url: "#",
      icon: PieChart,
    },
    {
      name: "Likes & Comments",
      url: "#",
      icon: Map,
    },
    {
      name: "Settings",
      url: "#",
      icon: Settings2,
    },
  ],
}

export function AppSidebar({
  ...props
}) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavProjects projects={data.projects} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
