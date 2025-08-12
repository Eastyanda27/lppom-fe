import { Menu } from 'lucide-react';
import { HiBellAlert } from "react-icons/hi2";
import LogoLPPOM from '../ui/logo';
import { Badge } from '../ui/badge';

interface HeadbarProps {
  toggleSidebar: () => void;
}

export default function Headbar({ toggleSidebar,}: HeadbarProps) {
  return (
    <header className="fixed z-10 top-0 left-0 flex w-full h-[90px] transition-all">
      <span className="flex flex-1 items-center justify-between gap-[22px] p-[10px_16px] bg-[color:var(--primary-500)] shadow-[0px_1px_3px_0px_#0F11141A]">
        <div className="bg-[color:var(--neutral-1)] w-[240px] h-[70px] px-[40px] py-[14px] rounded-[6px] flex items-center justify-center gap-[8px]">
          <LogoLPPOM className="h-full object-contain"/>
        </div>
        <div className="flex flex-1 w-full h-auto items-center justify-between">
          <Menu
            className="cursor-pointer stroke-[2.5] text-white"
            onClick={toggleSidebar}
          />
          <span className="flex items-center w-auto h-auto gap-[12px] justify-end">
          <div className="relative flex items-center justify-center w-[46px] h-[46px] rounded-full border border-[color:var(--primary-100)] bg-[color:var(--primary-50)] cursor-pointer">
              <div className="flex items-center justify-center w-[24px] h-[24px]">
                <HiBellAlert className="w-full h-full text-[color:var(--primary-500)]" />
              </div>
              <Badge variant="red" className="w-[20px] h-[20px] absolute -top-2 -right-1">
                12
              </Badge>
            </div>
            <div className="flex items-center w-auto h-[50px] gap-[10px] rounded-[8px] px-[12px] py-[10px] bg-[color:var(--primary-400)]">
              <img src="/image/avatar/avatar.png" alt="Hasan Waulat" className="w-[32px] h-[32px] rounded-[16px] object-cover"/>
              <div className="w-auto h-auto opacity-100">
                <p style={{ fontFamily: "var(--font-poppins)" }} className="font-medium text-[14px] leading-[100%] tracking-[0] align-middle text-[color:var(--neutral-1)] w-[101px] h-[21px] truncate">
                  Hasan Waulat
                </p>
                <p style={{ fontFamily: "var(--font-head)" }} className="font-normal text-[12px] leading-[100%] tracking-[0] align-middle text-[color:var(--neutral-1)] w-[101px] h-[16px] truncate">
                  Admin
                </p>
              </div>
            </div>
          </span>
        </div>
      </span>
    </header>
  );
}