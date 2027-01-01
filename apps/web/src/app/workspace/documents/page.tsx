import { ModuleWorkspace } from "@/components/workspace/module-workspace";
import { DocumentUploadForm } from "./document-upload-form";
type Props = { searchParams: Promise<{ businessId?: string }> };
export default async function DocumentsPage({ searchParams }: Props) {
  const { businessId } = await searchParams;
  return <div className="space-y-6"><ModuleWorkspace title="Documents and evidence" description="Review business documents and their upload, scanning, processing and verification states. Files must remain private and accessible only through authorized backend operations." businessId={businessId} sections={[{ title: "Business document library", endpoint: id => `/businesses/${encodeURIComponent(id)}/documents`, detailPath: documentId => `/workspace/documents/${encodeURIComponent(documentId)}`, description: "Document metadata and processing status. Permanent public file URLs are never displayed." }]} unavailableNote="The backend must validate file signatures, enforce upload limits, scan for malware, and verify upload ownership. A browser upload alone is not accepted evidence." />{businessId && <DocumentUploadForm businessId={businessId}/>}</div>;
}
