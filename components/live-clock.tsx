"use client";

import { useEffect, useState } from "react";
import { Clock, MapPin } from "lucide-react";

export function LiveClock() {
  const [time, setTime] = useState<Date | null>(null);

  useEffect(() => {
    setTime(new Date());
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!time) return null;

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getTimezone = () => {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  };

  return (
    <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30 border border-border/50">
      <div className="p-2 rounded-full bg-primary/10">
        <Clock className="w-4 h-4 text-primary" />
      </div>
      <div className="flex flex-col">
        <span className="text-sm font-mono font-semibold text-foreground tracking-wide">
          {formatTime(time)}
        </span>
        <span className="text-xs text-muted-foreground">{formatDate(time)}</span>
        <span className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
          <MapPin className="w-3 h-3" />
          {getTimezone()}
        </span>
      </div>
    </div>
  );
}
