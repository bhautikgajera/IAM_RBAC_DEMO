import type { Role } from "@/types";

const roleStyles: Record<Role, string> = {
  Admin: "bg-red-100 text-red-800",
  Manager: "bg-blue-100 text-blue-800",
  Staff: "bg-green-100 text-green-800",
  Client: "bg-gray-100 text-gray-800",
};

interface BadgeProps {
  role: Role;
  className?: string;
}

export default function Badge({ role, className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${roleStyles[role]} ${className}`}
    >
      {role}
    </span>
  );
}
