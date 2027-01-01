import { ModuleWorkspace } from "@/components/workspace/module-workspace";
type Props = { searchParams: Promise<{ businessId?: string }> };
export default async function DocumentsPage({ searchParams }: Props) {
  const { businessId } = await searchParams;
  return <ModuleWorkspace title="Documents and evidence" description="Review business documents and their upload, scanning, processing and verification states. Files must remain private and accessible only through authorized backend operations." businessId={businessId} sections={[{ title: "Business document library", endpoint: id => `/businesses/${encodeURIComponent(id)}/documents`, detailPath: documentId => `/workspace/documents/${encodeURIComponent(documentId)}`, description: "Document metadata and processing status. Permanent public file URLs are never displayed." }]} unavailableNote="Secure upload requires a backend upload intent, short-lived storage URL, upload completion verification, file-signature validation and malware scanning. A browser upload alone must never be treated as accepted evidence." />;
}
