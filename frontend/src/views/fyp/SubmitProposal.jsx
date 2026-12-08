"use client";

import { useEffect, useState } from "react";
import { message } from "antd";
import { FypForm } from "../../components/fyp/FypUi";
import { api } from "../../lib/api";

const DOMAINS = ["Web", "Mobile", "AI / ML", "IoT", "Data Science", "Blockchain", "Cyber Security", "Other"];

export default function SubmitProposal() {
  const [supervisors, setSupervisors] = useState([]);

  useEffect(() => {
    api("/supervisors")
      .then(setSupervisors)
      .catch((err) => message.error(err.message));
  }, []);

  const submit = async (values) => {
    const body = new FormData();
    body.append("title", values.title);
    body.append("supervisorId", values.supervisor);
    body.append("domain", values.domain || "");
    body.append("abstract", values.abstract);
    if (values.document) body.append("document", values.document);
    await api("/proposals", { method: "POST", body });
  };

  return (
    <FypForm
      title="Submit Proposal"
      subtitle="Your proposal goes to the selected supervisor for approval."
      submitText="Submit Proposal"
      successText="Proposal submitted for review"
      redirectTo="/proposals"
      onSubmit={submit}
      fields={[
        { name: "title", label: "Project Title", full: true, required: true },
        {
          name: "supervisor",
          label: "Preferred Supervisor",
          type: "select",
          required: true,
          options: supervisors.map((s) => ({
            value: String(s.id),
            label: s.expertise ? `${s.fullName} — ${s.expertise}` : s.fullName,
          })),
        },
        { name: "domain", label: "Domain", type: "select", options: DOMAINS },
        { name: "abstract", label: "Abstract", type: "textarea", placeholder: "Problem statement, objectives, scope and expected outcome (at least 30 characters)", required: true },
        { name: "document", label: "Proposal Document", type: "file" },
      ]}
    />
  );
}
