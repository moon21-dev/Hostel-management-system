/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import React, { useEffect, useState } from "react";
import { Calendar, Home, Inbox, Search, Settings } from "lucide-react";
import { LogOut, User as UserIcon } from "lucide-react";
import { useRouter, usePathname } from "next/navigation";

import {
  Sidebar,
  SidebarContent,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/common/Navigation/sidebar";

import { cn } from "@/lib/utils";
import Link from "next/link";

// Menu items
const menuItems = {
  student: [
    {
      title: "Overview",
      url: "/student/dashboard/overview",
      icon: Home,
    },
    {
      title: "Hostel Application",
      url: "/student/dashboard/apply",
      icon: Search,
    },
    {
      title: "Complaints",
      url: "/student/dashboard/complaints",
      icon: Settings,
    },
  ],

  admin: [
    {
      title: "Overview",
      value: "overview",
      url: "/admin/dashboard/overview",
      icon: Home,
    },
    {
      title: "Hostels",
      value: "hostels",
      url: "/admin/dashboard/hostels",
      icon: Inbox,
    },
    {
      title: "Rooms",
      value: "rooms",
      url: "/admin/dashboard/rooms",
      icon: Calendar,
    },
    {
      title: "Applications",
      value: "applications",
      url: "/admin/dashboard/applications",
      icon: Settings,
    },
    {
      title: "Complaints",
      value: "complaints",
      url: "/admin/dashboard/complaints",
      icon: Settings,
    },
  ],
};

export function AppSidebar({ type = "student", user }) {
  const pathName = usePathname();
  const router = useRouter();

  const [fullName, setFullName] = useState("");

  useEffect(() => {
    // First priority: prop user
    if (user?.full_name) {
      setFullName(user.full_name);
      return;
    }

    // Fallback: localStorage
    try {
      const storedUser = localStorage.getItem("user");

      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        setFullName(parsedUser.full_name || "User");
      }
    } catch (error) {
      console.error("Failed to load user:", error);
    }
  }, [user]);

  const handleLogout = () => {
    localStorage.clear();
    router.push("/auth");
  };

  return (
    <Sidebar>
      {/* Sidebar Header */}
      <div className="px-4 py-5 border-b flex items-center gap-2 bg-muted/50">
        <span className="text-xl font-extrabold tracking-tight text-primary">
          HostelSA
        </span>
      </div>

      {/* Sidebar Content */}
      <SidebarContent>
        <SidebarGroupContent>
          <SidebarMenu>
            {menuItems[type].map((item) => {
              const isActive = pathName === item.url;

              return (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={isActive}
                  >
                    <Link
                      href={item.url}
                      className={cn(
                        "h-10 text-[16px] flex gap-2 items-center",
                        item.value
                      )}
                    >
                      <item.icon className="h-5 w-5" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarContent>

      {/* Sidebar Footer */}
      <div className="mt-auto px-4 py-8 border-t flex items-center gap-3 bg-muted/50">
        <UserIcon className="h-5 w-5 text-muted-foreground" />

        <span
          className="flex-1 truncate font-medium text-sm"
          title={fullName || "User"}
        >
          {fullName || "User"}
        </span>

        <button
          onClick={handleLogout}
          className="flex items-center gap-1 text-destructive hover:underline text-sm font-medium"
          title="Logout"
        >
          <LogOut className="h-5 w-5" />
          Logout
        </button>
      </div>
    </Sidebar>
  );
}