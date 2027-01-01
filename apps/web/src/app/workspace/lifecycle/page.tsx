import { ModuleWorkspace } from "@/components/workspace/module-workspace";
type Props = { searchParams: Promise<{ businessId?: string }> };
export default async function LifecyclePage({ searchParams }: Props) {
  const { businessId } = await searchParams;
  return <ModuleWorkspace title="Business registration and licensing" description="Track lifecycle cases, registration steps, licences, permits, renewals and supporting evidence for an authorized business. Completing a BizComply workflow does not mean a government authority has approved an application." businessId={businessId} sections={[{ title: "Lifecycle cases", endpoint: id => `/businesses/${encodeURIComponent(id)}/lifecycle-cases`, detailPath: caseId => `/workspace/lifecycle/${encodeURIComponent(caseId)}`, description: "Establishment, registration, licensing, renewal, amendment and closure workflows returned by the backend." }, { title: "Licences and permits", endpoint: id => `/businesses/${encodeURIComponent(id)}/licenses`, description: "Recorded licences and permits, including authority and validity information where supplied." }]} />;
}
