import { ModuleWorkspace } from "@/components/workspace/module-workspace";
type Props = { searchParams: Promise<{ businessId?: string }> };
export default async function CalendarPage({ searchParams }: Props) {
  const { businessId } = await searchParams;
  const today = new Date();
  const from = today.toISOString().slice(0, 10);
  const end = new Date(today.getTime()); end.setUTCDate(end.getUTCDate() + 90);
  const to = end.toISOString().slice(0, 10);
  return <ModuleWorkspace title="Compliance calendar" description="View business obligations, tasks, licence expiries and reminders returned by the API. Dates are displayed as supplied; estimated dates must not be mistaken for confirmed legal deadlines." businessId={businessId} sections={[{ title: "Upcoming calendar items", endpoint: id => `/businesses/${encodeURIComponent(id)}/calendar?from=${from}&to=${to}&timezone=Africa%2FAddis_Ababa`, description: `Calendar window: ${from} to ${to} (Gregorian date values, Addis Ababa timezone).` }]} unavailableNote="The frontend does not derive statutory deadlines, calculate grace periods or convert dates into the Ethiopian calendar. Those behaviors require an authoritative backend contract and tested calendar implementation." />;
}
