import { cn } from "@/utils/cn";
import { NavLink } from "react-router";
import { Car, ChartColumnBig, CheckCheck, ChevronRight, Church, CircleDollarSign, Clock, File, FileCheck, Gauge, Layers, Receipt, Repeat, User } from "lucide-react";
import { useState } from "react";

interface SidebarProps {
  isSidebarOpen: boolean;
}

export default function Sidebar({ isSidebarOpen }: SidebarProps) {
  const [openMaster, setOpenMaster] = useState(false);
  const [openUser, setOpenUser] = useState(false);

  return (
    <div className={cn("fixed z-10 top-[106px] -left-60 w-60 h-full pb-4 transition-all overflow-hidden", isSidebarOpen && "left-4")}>
      <div style={{ fontFamily: "var(--font-head)" }} className={cn("flex flex-1 flex-col gap-y-3 py-3 h-[calc(100%-106px)] bg-white shadow-sm rounded-xl", isSidebarOpen && "overflow-y-auto")}>
        <div className="font-semibold px-3 text-sm">Menu</div>
        <div className="flex flex-col px-3 gap-y-1">
          <NavLink to="/" className="flex items-center gap-x-3 h-10 p-2">
            <Gauge className="text-black w-5 h-5" />
            <span className="text-black text-[12px]">Dashboard</span>
          </NavLink>
          <NavLink to="/" className="flex items-center gap-x-3 h-10 p-2">
            <Car className="text-black w-5 h-5" />
            <span className="text-black text-[12px]">Business Trip</span>
          </NavLink>
          <NavLink to="/" className="flex items-center gap-x-3 h-10 p-2">
            <Receipt className="text-black w-5 h-5" />
            <span className="text-black text-[12px]">Reimburse List</span>
          </NavLink>
          <NavLink to="/" className="flex items-center gap-x-3 h-10 p-2">
            <FileCheck className="text-black w-5 h-5" />
            <span className="text-black text-[12px]">Attendance List</span>
          </NavLink>
          <NavLink to="/" className="flex items-center gap-x-3 h-10 p-2">
            <Clock className="text-black w-5 h-5" />
            <span className="text-black text-[12px]">Overtime</span>
          </NavLink>
          <NavLink to="/" className="flex items-center gap-x-3 h-10 p-2">
            <File className="text-black w-5 h-5" />
            <span className="text-black text-[12px]">Report</span>
          </NavLink>
          <NavLink to="/" className="flex items-center gap-x-3 h-10 p-2">
            <Church className="text-black w-5 h-5" />
            <span className="text-black text-[12px]">Medical Claim</span>
          </NavLink>
          <NavLink to="/" className="flex items-center gap-x-3 h-10 p-2">
            <CheckCheck className="text-black w-5 h-5" />
            <span className="text-black text-[12px]">Approval</span>
          </NavLink>
          <NavLink to="/" className="flex items-center gap-x-3 h-10 p-2">
            <Repeat className="text-black w-5 h-5" />
            <span className="text-black text-[12px]">Application Leave</span>
          </NavLink>
          <NavLink to="/" className="flex items-center gap-x-3 h-10 p-2">
            <CircleDollarSign className="text-black w-5 h-5" />
            <span className="text-black text-[12px]">Payroll</span>
          </NavLink>
          <NavLink to="/" className="flex items-center gap-x-3 h-10 p-2">
            <ChartColumnBig className="text-black w-5 h-5" />
            <span className="text-black text-[12px]">KPI</span>
          </NavLink>
          <div className="space-y-1.5">
            <div 
              onClick={() => setOpenMaster(!openMaster)}
              className={`flex items-center justify-between h-10 p-2 group rounded-md cursor-pointer transition-color ${
                openMaster
                  ? "bg-[color:var(--primary-500)] border-[color:var(--primary-600)]"
                  : "bg-white border-gray-300"
              }`}
            >
              <div className="flex items-center gap-x-3">
                <Layers className={`w-5 h-5 ${openMaster ? "text-white" : "text-black"}`} />
                <span className={`text-xs ${openMaster ? "text-white" : "text-black"}`}>Master Data</span>
              </div>
              <ChevronRight className={`transition-transform ${openMaster ? "rotate-90 text-white" : "text-black"}`} size={20} />
            </div>
            {openMaster && (
              <div className="flex flex-col">
                <NavLink
                  to="/"
                  className="flex items-center gap-x-3 h-10 ml-5 pl-5 rounded-md text-xs text-black"
                >
                  Zone
                </NavLink>
                <NavLink
                  to="/"
                  className="flex items-center gap-x-3 h-10 ml-5 pl-5 rounded-md text-xs text-black hover:bg-gray-100"
                >
                  Rank Group
                </NavLink>
                <NavLink
                  to="/"
                  className="flex items-center gap-x-3 h-10 ml-5 pl-5 rounded-md text-xs text-black hover:bg-gray-100"
                >
                  Application
                </NavLink>
                <NavLink
                  to="/"
                  className="flex items-center gap-x-3 h-10 ml-5 pl-5 rounded-md text-xs text-black hover:bg-gray-100"
                >
                  Configuration
                </NavLink>
                <NavLink
                  to="/"
                  className="flex items-center gap-x-3 h-10 ml-5 pl-5 rounded-md text-xs text-black hover:bg-gray-100"
                >
                  Overtime
                </NavLink>
                <NavLink
                  to="/"
                  className="flex items-center gap-x-3 h-10 ml-5 pl-5 rounded-md text-xs text-black hover:bg-gray-100"
                >
                  Payroll
                </NavLink>
              </div>
            )}
          </div>
          <div className="space-y-1.5">
            <div 
              onClick={() => setOpenUser(!openUser)}
              className={`flex items-center justify-between h-10 p-2 group rounded-md cursor-pointer transition-color ${
                openUser
                  ? "bg-[color:var(--primary-500)] border-[color:var(--primary-600)]"
                  : "bg-white border-gray-300"
              }`}
            >
              <div className="flex items-center gap-x-3">
                <User className={`w-5 h-5 ${openUser ? "text-white" : "text-black"}`} />
                <span className={`text-xs ${openUser ? "text-white" : "text-black"}`}>User</span>
              </div>
              <ChevronRight className={`transition-transform ${openUser ? "rotate-90 text-white" : "text-black"}`} size={20} />
            </div>
            {openUser && (
              <div className="flex flex-col">
                <NavLink
                  to="/"
                  className="flex items-center gap-x-3 h-10 ml-5 pl-5 rounded-md text-xs text-black"
                >
                  User Account
                </NavLink>
                <NavLink
                  to="/"
                  className="flex items-center gap-x-3 h-10 ml-5 pl-5 rounded-md text-xs text-black hover:bg-gray-100"
                >
                  User Access
                </NavLink>
                <NavLink
                  to="/"
                  className="flex items-center gap-x-3 h-10 ml-5 pl-5 rounded-md text-xs text-black hover:bg-gray-100"
                >
                  Admin Departement
                </NavLink>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}