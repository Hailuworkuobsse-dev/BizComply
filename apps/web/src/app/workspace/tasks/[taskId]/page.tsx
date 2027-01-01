import { ResourceDetail } from "@/components/workspace/resource-detail";
type Props = { params: Promise<{ taskId: string }> };
export default async function TaskDetailPage({ params }: Props) { const { taskId } = await params; return <ResourceDetail title="Task details" endpoint={`/tasks/${encodeURIComponent(taskId)}`} backHref="/workspace/tasks" description="Review the task record and backend-confirmed status. This page does not infer task completion."/>; }
