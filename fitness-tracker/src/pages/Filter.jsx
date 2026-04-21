import React, { useState } from "react";
import { useAppContext } from "../context/AppContext";
import ActivityCard from "../components/ActivityCard";
import { LoadingSpinner, ErrorMessage } from "../components/StatusComponents";

const Filter = () => {
  const { state } = useAppContext();
  const { activities, loading, error } = state;

  const [filterInput, setFilterInput] = useState("");
  const [goalFilter, setGoalFilter] = useState("all");
  const [minSteps, setMinSteps] = useState("");
  const [maxCalories, setMaxCalories] = useState("");

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;

  const filtered = activities.filter((a) => {
    const nameMatch = filterInput.trim() === "" ||
      a.name.toLowerCase().includes(filterInput.trim().toLowerCase());
    const goalMatch =
      goalFilter === "all" ||
      (goalFilter === "achieved" && a.goalAchieved) ||
      (goalFilter === "not-achieved" && !a.goalAchieved);
    const stepsMatch = minSteps === "" || a.steps >= Number(minSteps);
    const calMatch = maxCalories === "" || a.caloriesBurned <= Number(maxCalories);
    return nameMatch && goalMatch && stepsMatch && calMatch;
  });

  const inputStyle = {
    padding: "0.75rem 1rem", borderRadius: "8px", background: "#1e1e2f",
    color: "#fff", border: "1px solid #3e3e5f", fontSize: "0.95rem", width: "100%",
  };
  const labelStyle = {
    display: "block", marginBottom: "0.4rem", color: "#94a3b8",
    fontSize: "0.82rem", fontWeight: "600", textTransform: "uppercase",
  };

  return (
    <div style={{ padding: "2rem" }}>
      <div style={{ marginBottom: "1.8rem" }}>
        <h1 style={{ fontSize: "1.8rem", fontWeight: "700" }}>🔍 Filter Activities</h1>
        <p style={{ color: "#64748b", marginTop: "0.3rem" }}>
          Showing {filtered.length} of {activities.length} activities
        </p>
      </div>

      <div style={{
        background: "#1e1e2f", border: "1px solid #2e2e3f", borderRadius: "12px",
        padding: "1.5rem", marginBottom: "2rem",
        display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem",
      }}>
        <div>
          <label style={labelStyle}>Search by Name</label>
          <input
            type="text"
            data-testid="filter-input"
            placeholder="e.g. Running, Yoga..."
            value={filterInput}
            onChange={(e) => setFilterInput(e.target.value)}
            style={inputStyle}
          />
        </div>
        <div>
          <label style={labelStyle}>Goal Status</label>
          <select value={goalFilter} onChange={(e) => setGoalFilter(e.target.value)} style={inputStyle}>
            <option value="all">All</option>
            <option value="achieved">Goal Achieved</option>
            <option value="not-achieved">Not Achieved</option>
          </select>
        </div>
        <div>
          <label style={labelStyle}>Min Steps</label>
          <input type="number" placeholder="e.g. 5000" value={minSteps}
            onChange={(e) => setMinSteps(e.target.value)} style={inputStyle} min="0" />
        </div>
        <div>
          <label style={labelStyle}>Max Calories</label>
          <input type="number" placeholder="e.g. 500" value={maxCalories}
            onChange={(e) => setMaxCalories(e.target.value)} style={inputStyle} min="0" />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div style={{ textAlign: "center", padding: "3rem", color: "#64748b" }}>
          <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>🏜️</div>
          <p>No activities match your filters.</p>
          <button
            onClick={() => { setFilterInput(""); setGoalFilter("all"); setMinSteps(""); setMaxCalories(""); }}
            style={{ marginTop: "1rem", padding: "0.5rem 1.2rem", background: "#8b5cf6", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer" }}
          >
            Clear Filters
          </button>
        </div>
      ) : (
        filtered.map((activity) => (
          <ActivityCard key={activity.activityId} activity={activity} />
        ))
      )}
    </div>
  );
};

export default Filter;