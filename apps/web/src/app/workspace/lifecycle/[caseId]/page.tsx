import { ResourceDetail } from "@/components/workspace/resource-detail";
type Props = { params: Promise<{ caseId: string }> };
export default async function LifecycleCasePage({ params }: Props) { const { caseId } = await params; return <ResourceDetail title="Lifecycle case" endpoint={`/lifecycle-cases/${encodeURIComponent(caseId)}`} backHref="/workspace/lifecycle" description="Review the lifecycle case and backend-reported progress. A completed internal case is not government approval."/>; }
