import { ModuleWorkspace } from "@/components/workspace/module-workspace";
type Props = { searchParams: Promise<{ businessId?: string }> };
export default async function TaxPage({ searchParams }: Props) {
  const { businessId } = await searchParams;
  return <ModuleWorkspace title="Tax compliance" description="A restricted workspace for tax-related records, filing evidence, payment references and tax-clearance status. It must distinguish user-reported records from authority-confirmed outcomes." businessId={businessId} sections={[]} unavailableNote="The current API contract does not define tax registration, filing, payment, tax-period, tax-clearance or tax-assessment endpoints. It only proposes restricted business identifier access. No TIN or tax data is requested or displayed here until the backend defines field-level permissions, masking, audit logging, retention and verification semantics. This screen is intentionally not connected to an invented tax API." />;
}
