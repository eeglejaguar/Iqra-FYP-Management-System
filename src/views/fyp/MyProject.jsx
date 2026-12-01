"use client";

import { projects, students, milestones } from "../../mock/fyp";
import { StatusBadge, ProgressBar, useGo } from "../../components/fyp/FypUi";

// The demo student belongs to group G-01.
const GROUP = "G-01";

export default function MyProject() {
  const go = useGo();
  const project = projects.find((p) => p.group === GROUP);
  const members = students.filter((s) => s.group === GROUP);

  return (
    <>
      <div className="fyp-form-card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16 }}>
          <div>
            <h2>{project.title}</h2>
            <p className="fyp-subtitle">Group {project.group} &middot; {project.session}</p>
          </div>
          <StatusBadge value={project.status} />
        </div>

        <div className="fyp-detail-grid">
          <div><div className="k">Supervisor</div><div className="v">{project.supervisor}</div></div>
          <div><div className="k">Domain</div><div className="v">{project.domain}</div></div>
          <div>
            <div className="k">Group Members</div>
            <div className="v">{members.map((m) => `${m.name} (${m.studentId})`).join(", ")}</div>
          </div>
          <div><div className="k">Overall Progress</div><ProgressBar value={project.progress} /></div>
        </div>
      </div>

      <div className="fyp-form-card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2 style={{ fontSize: 20, margin: 0 }}>Milestones</h2>
          <button className="fyp-btn small" onClick={() => go("/milestones/submit")}>Submit Deliverable</button>
        </div>
        <ul className="fyp-timeline">
          {milestones.map((m) => (
            <li key={m.id}>
              <div>
                <div className="name">{m.name}</div>
                <div className="due">Due {m.due}{m.marks !== "-" ? ` \u00b7 Marks ${m.marks}` : ""}</div>
              </div>
              <StatusBadge value={m.status} />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
