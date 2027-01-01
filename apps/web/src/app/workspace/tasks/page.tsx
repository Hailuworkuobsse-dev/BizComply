import { ModuleWorkspace } from "@/components/workspace/module-workspace";
import { TaskCreateForm } from "./task-create-form";
type Props = { searchParams: Promise<{ businessId?: string }> };
export default async function TasksPage({ searchParams }: Props) {
  const { businessId } = await searchParams;
  return <div className="space-y-6"><ModuleWorkspace title="Tasks and workflows" description="Track accountable actions, assignees, priorities, due dates and progress connected to a business obligation or lifecycle case." businessId={businessId} sections={[{ title: "Business tasks", endpoint: id => `/businesses/${encodeURIComponent(id)}/tasks`, detailPath: taskId => `/workspace/tasks/${encodeURIComponent(taskId)}`, description: "Tasks and status returned by the backend. State transitions must be confirmed by the API." }]} unavailableNote="Task assignment, status transitions, comments and evidence linking require backend authorization and transition validation. The interface will not mark work complete without a successful API response." />{businessId && <TaskCreateForm businessId={businessId}/>}</div>;
}
