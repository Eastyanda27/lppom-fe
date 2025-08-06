import dayjs from "dayjs";
import { useState, useEffect } from "react";

export const useTime = (format: string = "dddd, DD MMMM YYYY, HH:mm:ss") => {
  const [time, setTime] = useState<string>(dayjs().format(format));

  useEffect(() => {
    let interval = setInterval(()=>setTime(dayjs().format(format)), 100);
    return () => clearInterval(interval);
  }, [format]);

  return time;
};