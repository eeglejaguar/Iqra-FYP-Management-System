"use client";

import './MISReporting.css';
const MISReporting = () => {
  return (
    <div className="mis-wrapper">

      {/* BACKGROUND DASHBOARD */}
      <div className="mis-dashboard">
   <div className="table-area">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="table-row"></div>
          ))}
        </div>

        {/* ACTIONS */}
        <div className="action-row">
          <button>Generate</button>
          <button>Export</button>
          <button>Filter</button>
        </div>
        {/* KPI CARDS */}
        <div className="kpi-row">
          <div className="kpi-card"></div>
          <div className="kpi-card"></div>
          <div className="kpi-card"></div>
          <div className="kpi-card"></div>
        </div>

        {/* CHART */}
        <div className="chart-area">
          <div className="chart-bar"></div>
          <div className="chart-bar"></div>
          <div className="chart-bar"></div>
          <div className="chart-bar"></div>
          <div className="chart-bar"></div>
        </div>
        

        {/* TABLE */}
     

      </div>

      {/* OVERLAY MESSAGE */}
      <div className="mis-overlay">
        <h2>MIS Reporting</h2>
        <p>
          MIS reporting will be added as per your requirements.
          <br />
      
        </p>
      </div>

    </div>
  );
};

export default MISReporting;



