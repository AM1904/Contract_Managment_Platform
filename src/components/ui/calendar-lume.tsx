"use client";

import { useState } from "react";
import {
  format,
  eachYearOfInterval,
  startOfYear,
  endOfYear,
  eachMonthOfInterval,
} from "date-fns";
import { Calendar as BaseCalendar } from "@/components/ui/Calendar";
import { Button } from "@/components/ui/Button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface CalendarLumeProps {
  selected?: Date;
  onSelect?: (date: Date | undefined) => void;
  className?: string;
}

export function CalendarLume({ selected, onSelect, className }: CalendarLumeProps) {
  const today = new Date();
  const [step, setStep] = useState<"year" | "month" | "day">("day"); // Default to day view usually better for UX
  const [selectedYear, setSelectedYear] = useState<number>(selected?.getFullYear() || today.getFullYear());
  const [selectedMonth, setSelectedMonth] = useState<number>(selected?.getMonth() || today.getMonth());
  
  // Update internal state when external prop changes, but only if step is day to avoid jumping around during selection
  // actually, syncing state is good, but let's be careful not to reset user navigation
  
  const handleDateSelect = (date: Date | undefined) => {
    if (onSelect) {
        onSelect(date);
    }
  };

  // years 1900 → 2100
  const yearRange = eachYearOfInterval({
    start: startOfYear(new Date(1900, 0, 1)),
    end: endOfYear(new Date(2100, 11, 31)),
  });

  return (
    <div className={cn("p-3 w-[320px]", className)}> 
      {/* Header */}
      <div className="flex justify-between items-center mb-4 px-1">
        <h2 className="font-semibold text-sm">
          {step === "year" && "Select Year"}
          {step === "month" && `${selectedYear}`}
          {step === "day" && format(new Date(selectedYear, selectedMonth), "MMMM yyyy")}
        </h2>

        {/* Breadcrumb buttons */}
        <div className="flex gap-1">
           {step !== "year" && (
              <Button
                variant="ghost"
                size="sm"
                className="h-7 text-xs"
                onClick={() => setStep("year")}
              >
                {selectedYear}
              </Button>
           )}
           {step === "day" && (
              <Button
                variant="ghost"
                size="sm"
                className="h-7 text-xs"
                onClick={() => setStep("month")}
              >
                {format(new Date(selectedYear, selectedMonth), "MMM")}
              </Button>
           )}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {step === "year" && (
          <motion.div
            key="year"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="h-[280px]"
          >
            <ScrollArea className="h-full pr-3">
              <div className="grid grid-cols-4 gap-2">
                {yearRange.map((year) => (
                  <Button
                    key={year.getFullYear()}
                    variant={
                      year.getFullYear() === selectedYear ? "default" : "outline"
                    }
                    size="sm"
                    className={cn(
                        "h-8 text-xs w-full",
                        year.getFullYear() === selectedYear ? "bg-primary text-primary-foreground" : "border-transparent bg-secondary/30 hover:bg-secondary"
                    )}
                    onClick={() => {
                      setSelectedYear(year.getFullYear());
                      setStep("month");
                    }}
                  >
                    {year.getFullYear()}
                  </Button>
                ))}
              </div>
            </ScrollArea>
          </motion.div>
        )}

        {step === "month" && (
          <motion.div
            key="month"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-3 gap-2 h-[280px] content-start"
          >
            {eachMonthOfInterval({
              start: startOfYear(new Date(selectedYear, 0, 1)),
              end: endOfYear(new Date(selectedYear, 11, 31)),
            }).map((month) => (
              <Button
                key={month.toISOString()}
                variant={
                  month.getMonth() === selectedMonth ? "default" : "outline"
                }
                className={cn(
                    "h-10 flex flex-col items-center justify-center",
                    month.getMonth() === selectedMonth ? "bg-primary text-primary-foreground" : "border-transparent bg-secondary/30 hover:bg-secondary"
                )}
                onClick={() => {
                  setSelectedMonth(month.getMonth());
                  setStep("day");
                }}
              >
                <span className="text-sm font-medium">
                  {format(month, "MMM")}
                </span>
              </Button>
            ))}
          </motion.div>
        )}

        {step === "day" && (
          <motion.div
            key="day"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <BaseCalendar
              mode="single"
              month={new Date(selectedYear, selectedMonth)}
              selected={selected}
              onSelect={handleDateSelect}
              onMonthChange={(date) => {
                setSelectedYear(date.getFullYear());
                setSelectedMonth(date.getMonth());
              }}
              className="rounded-md border-none p-0 w-full"
              classNames={{
                  month: "space-y-4 w-full",
                  table: "w-full border-collapse space-y-1",
                  head_row: "grid grid-cols-7 mb-2 w-full",
                  row: "grid grid-cols-7 mt-2 w-full",
                  head_cell: "text-muted-foreground rounded-md w-full font-normal text-[0.8rem] text-center flex items-center justify-center",
                  cell: "h-9 w-full text-center text-sm p-0 relative flex items-center justify-center focus-within:relative focus-within:z-20",
                  day: "h-9 w-9 p-0 font-normal aria-selected:opacity-100 rounded-full hover:bg-secondary transition-colors",
                  day_selected: "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground rounded-full shadow-md",
                  day_today: "bg-accent text-accent-foreground rounded-full font-bold ring-1 ring-border",
                  day_outside: "text-muted-foreground opacity-50 aria-selected:bg-accent/50 aria-selected:text-muted-foreground aria-selected:opacity-30",
                  day_disabled: "text-muted-foreground opacity-50 cursor-not-allowed",
                  day_hidden: "invisible",
                  caption: "hidden", // Hide default caption since we have our own header
                  nav: "hidden" // Hide default nav since we control month via state
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
