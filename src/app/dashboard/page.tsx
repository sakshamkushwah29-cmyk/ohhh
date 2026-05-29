"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import DashboardView from "@/components/DashboardView";
import DepartmentView from "@/components/DepartmentView";
import ChatInterface from "@/components/ChatInterface";
import BackgroundBlobs from "@/components/BackgroundBlobs";

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <div className="flex h-screen overflow-hidden relative bg-[#050508]">
      <BackgroundBlobs />
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="ml-72 flex-1 flex flex-col overflow-y-auto overflow-x-hidden min-h-screen">
        <Header activeTab={activeTab} />

        {activeTab === "dashboard" ? (
          <DashboardView />
        ) : activeTab === "chat" ? (
          <ChatInterface />
        ) : (
          <DepartmentView department={activeTab} />
        )}
      </main>
    </div>
  );
}
