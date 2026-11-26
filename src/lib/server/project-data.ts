import "server-only";

import { getDatabase } from "@/lib/server/database";
import type { AuthUser } from "@/lib/server/auth";

export type ProjectSummary = {
  id: string;
  reference: string;
  name: string;
  service_category: string;
  status: string;
  completion_percent: number;
  expected_delivery_date: string | null;
  client_company: string | null;
};

export type ProjectMilestone = {
  id: string;
  title: string;
  details: string | null;
  due_date: string | null;
  status: string;
};

export function getVisibleProjects(user: AuthUser): ProjectSummary[] {
  const database = getDatabase();
  const isAdministrator = ["SUPER_ADMIN", "ADMIN", "PROJECT_MANAGER"].includes(user.role);
  const query = `
    SELECT p.id, p.reference, p.name, p.service_category, p.status,
      p.completion_percent, p.expected_delivery_date, c.company AS client_company
    FROM projects p
    JOIN clients c ON c.id = p.client_id
    ${user.role === "CLIENT"
      ? "WHERE c.user_id = ?"
      : user.role === "DEVELOPER"
        ? "WHERE p.assigned_user_id = ?"
        : isAdministrator
          ? ""
          : "WHERE 1 = 0"}
    ORDER BY p.created_at DESC
  `;
  const rows = user.role === "CLIENT" || user.role === "DEVELOPER"
    ? database.prepare(query).all(user.id)
    : database.prepare(query).all();
  return rows as unknown as ProjectSummary[];
}

export function getVisibleProject(user: AuthUser, id: string) {
  const project = getVisibleProjects(user).find((item) => item.id === id);
  if (!project) return null;
  const milestones = getDatabase().prepare(`
    SELECT id, title, details, due_date, status
    FROM project_milestones
    WHERE project_id = ?
    ORDER BY CASE WHEN due_date IS NULL THEN 1 ELSE 0 END, due_date, created_at
  `).all(project.id) as unknown as ProjectMilestone[];
  return { ...project, milestones };
}
