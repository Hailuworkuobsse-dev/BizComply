import { ModuleWorkspace } from "@/components/workspace/module-workspace";
type Props = { searchParams: Promise<{ businessId?: string }> };
export default async function CalendarPage({ searchParams }: Props) {
  const { businessId } = await searchParams;
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Addis_Ababa", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date());
  const datePart = (type: string) => parts.find(part => part.type === type)?.value ?? "";
  const year = Number(datePart("year")), month = Number(datePart("month")), day = Number(datePart("day"));
  const from = `${datePart("year")}-${datePart("month")}-${datePart("day")}`;
  const end = new Date(Date.UTC(year, month - 1, day + 90));
  const to = `${end.getUTCFullYear()}-${String(end.getUTCMonth() + 1).padStart(2, "0")}-${String(end.getUTCDate()).padStart(2, "0")}`;
  return <ModuleWorkspace title="Compliance calendar" description="View business obligations, tasks, licence expiries and reminders returned by the API. Dates are displayed as supplied; estimated dates must not be mistaken for confirmed legal deadlines." businessId={businessId} sections={[{ title: "Upcoming calendar items", endpoint: id => `/businesses/${encodeURIComponent(id)}/calendar?from=${from}&to=${to}&timezone=Africa%2FAddis_Ababa`, description: `Calendar window: ${from} to ${to} (Gregorian date values, Addis Ababa timezone).` }]} unavailableNote="The frontend does not derive statutory deadlines, calculate grace periods or convert dates into the Ethiopian calendar. Those behaviors require an authoritative backend contract and tested calendar implementation." />;
}
