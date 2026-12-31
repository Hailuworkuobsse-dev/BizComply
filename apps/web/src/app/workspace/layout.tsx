import { redirect } from "next/navigation";
import { ApiError, apiRequest } from "@/lib/api/client";
import { WorkspaceShell } from "@/components/workspace/workspace-shell";

type CurrentUser = {
  user?: { id?: string; fullName?: string; email?: string; preferredLanguage?: "en" | "am"; timezone?: string };
  memberships?: Array<{ tenantId: string; tenantName: string; role: string; status: string }>;
  permissions?: string[];
};

export default async function WorkspaceLayout({ children }: { children: React.ReactNode }) {
  let current: CurrentUser | undefined;
  let authUnavailable = false;
  try {
    current = await apiRequest<CurrentUser>("/auth/me");
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) redirect("/login?next=%2Fworkspace");
    authUnavailable = true;
  }

  const activeMembership = current?.memberships?.find(item => item.status === "ACTIVE");
  return <WorkspaceShell user={current?.user} tenantName={activeMembership?.tenantName} authUnavailable={authUnavailable}>{children}</WorkspaceShell>;
}
