"use client";

import { MdDashboard } from "react-icons/md";
import { FaCalendarAlt, FaUser, FaUserShield, FaProjectDiagram, FaUsers, FaGraduationCap, FaUserCheck } from "react-icons/fa";
import { RiFileList2Fill, RiInboxArchiveFill, RiFileUploadFill } from "react-icons/ri";
import { BsCalendarCheck } from "react-icons/bs";
import { MdGrading } from "react-icons/md";

// Sidebar menu for the Iqra FYP System.
// `roles` decides who sees each item; the route's page.jsx also enforces it.
// Roles: "admin" (FYP office / coordinator), "supervisor", "student".
export const menuConfig = [
  {
    label: "Dashboard",
    icon: MdDashboard,
    path: "/",
    roles: ["admin", "supervisor", "student"],
  },

  // ---------- ADMIN ----------
  {
    label: "Academic Sessions",
    icon: FaCalendarAlt,
    path: "/sessions",
    roles: ["admin"],
  },
  {
    label: "Users",
    icon: FaUser,
    roles: ["admin"],
    children: [
      { label: "All Users", path: "/users", roles: ["admin"] },
      { label: "Create User", path: "/users/create", roles: ["admin"] },
    ],
  },
  {
    label: "Supervisor Approvals",
    icon: FaUserCheck,
    path: "/supervisor-approvals",
    roles: ["admin"],
  },
  {
    label: "Roles",
    icon: FaUserShield,
    roles: ["admin"],
    children: [
      { label: "User Roles", path: "/roles", roles: ["admin"] },
      { label: "Assign Role", path: "/roles/assign", roles: ["admin"] },
    ],
  },

  // ---------- ADMIN + SUPERVISOR ----------
  {
    label: "Projects",
    icon: FaProjectDiagram,
    roles: ["admin", "supervisor"],
    children: [
      { label: "All Projects", path: "/projects", roles: ["admin", "supervisor"] },
      { label: "Create Project", path: "/projects/create", roles: ["admin"] },
    ],
  },
  {
    label: "FYP Groups",
    icon: FaUsers,
    roles: ["admin", "supervisor"],
    children: [
      { label: "All Groups", path: "/groups", roles: ["admin", "supervisor"] },
      { label: "Create Group", path: "/groups/create", roles: ["admin"] },
    ],
  },
  {
    label: "Proposals",
    icon: RiFileList2Fill,
    path: "/proposals",
    roles: ["admin", "supervisor"],
  },
  {
    label: "Submissions",
    icon: RiFileUploadFill,
    path: "/submissions",
    roles: ["admin", "supervisor"],
  },
  {
    label: "Evaluations",
    icon: MdGrading,
    roles: ["admin", "supervisor"],
    children: [
      { label: "All Evaluations", path: "/evaluations", roles: ["admin", "supervisor"] },
      { label: "Grade Group", path: "/evaluations/create", roles: ["admin", "supervisor"] },
    ],
  },

  // ---------- STUDENT ----------
  {
    label: "My Project",
    icon: FaProjectDiagram,
    roles: ["student"],
    children: [
      { label: "Project Overview", path: "/my-project", roles: ["student"] },
      { label: "My Proposals", path: "/proposals", roles: ["student"] },
      { label: "Submit Proposal", path: "/proposals/submit", roles: ["student"] },
    ],
  },
  {
    label: "Milestones",
    icon: RiFileUploadFill,
    roles: ["student"],
    children: [
      { label: "My Milestones", path: "/milestones", roles: ["student"] },
      { label: "Submit Deliverable", path: "/milestones/submit", roles: ["student"] },
    ],
  },
  {
    label: "Results",
    icon: FaGraduationCap,
    path: "/results",
    roles: ["student"],
  },

  // ---------- SUPERVISOR + STUDENT ----------
  {
    label: "Meetings",
    icon: BsCalendarCheck,
    path: "/meetings",
    roles: ["supervisor", "student"],
  },

  // ---------- EVERYONE ----------
  {
    label: "Messages",
    icon: RiInboxArchiveFill,
    roles: ["admin", "supervisor", "student"],
    children: [
      { label: "Inbox", path: "/inbox", roles: ["admin", "supervisor", "student"] },
      { label: "Outbox", path: "/outbox", roles: ["admin", "supervisor", "student"] },
    ],
  },
];
