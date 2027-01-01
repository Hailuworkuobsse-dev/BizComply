import { ResourceDetail } from "@/components/workspace/resource-detail";
type Props = { params: Promise<{ documentId: string }> };
export default async function DocumentDetailPage({ params }: Props) { const { documentId } = await params; return <ResourceDetail title="Document details" endpoint={`/documents/${encodeURIComponent(documentId)}`} backHref="/workspace/documents" description="Review document metadata and processing state. File content is not exposed through a permanent public URL."/>; }
