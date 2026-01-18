import React from "react";
import Navbar from "../components/layout/Navbar";
import { AppSidebar } from "@/components/app-sidebar";
import { Outlet } from "react-router-dom";
import { SidebarProvider } from "../components/ui/sidebar";
    
const DashboardLayout = () => {
    return (
        <SidebarProvider>
            <div className="flex min-h-screen w-full">
                {/* Sidebar */}
                <AppSidebar />

                {/* Main content */}
                <div className="flex flex-1 flex-col">

                   
                    <Navbar />

                    <main className="flex-1 p-6">
                        <Outlet />
                    </main>
                </div>
            </div>
        </SidebarProvider>
    );
};

export default DashboardLayout;
