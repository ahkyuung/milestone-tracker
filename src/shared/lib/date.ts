import { format, startOfWeek, addDays, getDaysInMonth as fnsGetDaysInMonth, eachDayOfInterval, startOfMonth, endOfMonth } from "date-fns";
import { ko } from "date-fns/locale";

export const getToday = (): string => {
  return format(new Date(), "yyyy-MM-dd");
};

export const getCurrentMonth = (): string => {
  return format(new Date(), "yyyy-MM");
};

export const getDaysInMonth = (year: number, month: number): number => {
  return fnsGetDaysInMonth(new Date(year, month - 1));
};

export const getWeekDates = (date: Date): string[] => {
  const monday = startOfWeek(date, { weekStartsOn: 1 });
  return Array.from({ length: 7 }, (_, i) =>
    format(addDays(monday, i), "yyyy-MM-dd")
  );
};

export const getMonthDates = (year: number, month: number): string[] => {
  const start = startOfMonth(new Date(year, month - 1));
  const end = endOfMonth(start);
  return eachDayOfInterval({ start, end }).map((d) => format(d, "yyyy-MM-dd"));
};

export const formatMonth = (dateStr: string): string => {
  const [year, month] = dateStr.split("-");
  return `${year}년 ${parseInt(month)}월`;
};
