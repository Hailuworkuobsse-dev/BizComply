import { ResourceDetail } from "@/components/workspace/resource-detail";
type Props = { params: Promise<{ obligationId: string }> };
export default async function ObligationDetailPage({ params }: Props) { const { obligationId } = await params; return <ResourceDetail title="Obligation details" endpoint={`/obligations/${encodeURIComponent(obligationId)}`} backHref="/workspace/obligations" description="Review the obligation record, its current status and any source citations returned by the backend."/>; }
