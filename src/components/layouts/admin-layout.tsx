import { cn } from "@/utils/cn";
import { useState, type ReactNode } from "react";

import Headbar from "./headbar";
import Sidebar from "./sidebar";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

import { Car, Gauge } from "lucide-react"; // contoh icon
import LiveClock from "../ui/liveclock";

function formatBreadcrumbText(str: string) {
  return str
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

const breadcrumbConfig: Record<string, ReactNode> = {
  dashboard: <Gauge className="w-[24px] h-[24px] text-[color:var(--neutral-5)]" />,
  "business-trip": <Car className="w-[24px] h-[24px] text-[color:var(--neutral-5)]" />,
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);

  const pathnames = location.pathname.split("/").filter((x) => x);
  
  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  }
  
  return (
    <>
      <Headbar toggleSidebar={toggleSidebar}/>
      <section
        className={cn(
          "relative flex p-4 m-0 pt-[106px] overflow-hidden transition-all", 
          isSidebarOpen && "pl-64"
        )}
      >
        <Sidebar isSidebarOpen={isSidebarOpen} />
        <div className="flex flex-col gap-[8px] w-full">
          <section className={cn(isSidebarOpen ? "pl-[22px]" : "pl-0 w-full")}>
            <Breadcrumb className="bg-[color:var(--neutral-1)] w-full h-[44px] justify-between rounded-[12px] pt-[6px] pr-[12px] pb-[6px] pl-[12px] shadow-[0px_1px_2px_0px_rgba(15,17,20,0.06)] opacity-100 flex items-center">
              <BreadcrumbList className="w-auto h-[32px] flex items-center">
                {pathnames.map((name, index) => {
                  const routeTo = "/" + pathnames.slice(0, index + 1).join("/");
                  const isLast = index === pathnames.length - 1;
                  const icon = breadcrumbConfig[name];

                  return (
                    <div key={routeTo} className="flex items-center">
                      {index > 0 && <BreadcrumbSeparator className="flex items-center justify-center w-[20px] h-[20px]"/>}
                      {icon && (
                        <>
                          <BreadcrumbItem>{icon}</BreadcrumbItem>
                          <BreadcrumbSeparator className="flex items-center justify-center w-[20px] h-[20px] text-[color:var(--neutral-5)]"/>
                        </>
                      )}

                      <BreadcrumbItem>
                        {isLast ? (
                          <BreadcrumbPage style={{ fontFamily: "var(--font-head)" }} className="font-semibold text-[14px] leading-[100%] align-middle text-[color:var(--neutral-9)]">
                            {formatBreadcrumbText(name)}
                          </BreadcrumbPage>
                        ) : (
                          <BreadcrumbLink asChild>
                            <a href={routeTo}>{formatBreadcrumbText(name)}</a>
                          </BreadcrumbLink>
                        )}
                      </BreadcrumbItem>
                    </div>
                  );
                })}
              </BreadcrumbList>
              <LiveClock/>
            </Breadcrumb>
          </section>
          <div className={cn(isSidebarOpen ? "pl-[22px]" : "pl-0 w-full")}>
            {children}
          </div>
        </div>
      </section>
    </>
  );
}