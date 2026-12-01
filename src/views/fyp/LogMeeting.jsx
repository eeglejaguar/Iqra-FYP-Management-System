"use client";

import { FypForm } from "../../components/fyp/FypUi";
import { groups } from "../../mock/fyp";

export default function LogMeeting() {
  return (
    <FypForm
      title="Log Meeting"
      subtitle="Record a supervision meeting with a group."
      submitText="Save"
      redirectTo="/meetings"
      fields={[
        { name: "group", label: "Group", type: "select", options: groups.map((g) => `${g.code} - ${g.project}`), required: true },
        { name: "date", label: "Meeting Date", type: "date", required: true },
        { name: "status", label: "Status", type: "select", options: ["Held", "Scheduled", "Cancelled"] },
        { name: "attendance", label: "Attendance", type: "select", options: ["All members present", "Partially present", "Absent"] },
        { name: "agenda", label: "Agenda / Discussion", type: "textarea", required: true },
        { name: "nextSteps", label: "Next Steps", type: "textarea" },
      ]}
    />
  );
}
