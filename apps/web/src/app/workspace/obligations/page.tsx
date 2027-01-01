import { ModuleWorkspace } from "@/components/workspace/module-workspace";
type Props = { searchParams: Promise<{ businessId?: string }> };
export default async function ObligationsPage({ searchParams }: Props) {
  const { businessId } = await searchParams;
  return <ModuleWorkspace title="Regulatory obligations" description="Review obligations returned for a business, including applicability, required actions, authority, due dates, verification state and source references. BizComply does not calculate legal requirements in the browser." businessId={businessId} sections={[{ title: "Business obligations", endpoint: id => `/businesses/${encodeURIComponent(id)}/obligations`, detailPath: obligationId => `/workspace/obligations/${encodeURIComponent(obligationId)}`, description: "Backend-assessed and reviewed obligations. A missing record is not proof that no legal obligation exists." }]} unavailableNote="The frontend does not generate obligations from business names or activity descriptions. The backend must evaluate verified business facts against approved, versioned regulatory rules and preserve citations before this screen can be treated as a compliance register." />;
}
