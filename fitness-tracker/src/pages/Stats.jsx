import React, { useEffect } from "react";
import { useAppContext } from "../context/AppContext";
import { LoadingSpinner, ErrorMessage } from "../components/StatusComponents";

const Stats = () => {
  const { state } = useAppContext();
  const { activities, loading, error } = state;

  // All derived — never stored in state
  const totalActivities = activities.length;
  const goalAchievedCount = activities.filter((a) => a.goalAchieved === true).length;
  const goalNotAchievedCount = activities.filter((a) => a.goalAchieved === false).length;
  const totalSteps = activities.reduce((sum, a) => sum + a.steps, 0);
  const totalCalories = activities.reduce((sum, a) => sum + a.caloriesBurned, 0);
  const totalMinutes = activities.reduce((sum, a) => sum + a.workoutMinutes, 0);
  const avgMinutes = totalActivities > 0 ? (totalMinutes / totalActivities).toFixed(1) : 0;

  // Mandatory window.appState exposure
  useEffect(() => {
    window.appState = {
      totalActivities,
      goalAchievedCount,
      goalNotAchievedCount,
    };
  }, [totalActivities, goalAchievedCount, goalNotAchievedCount]);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div style={{ padding: "2rem" }}>
      <div style={{ marginBottom: "1.8rem" }}>
        <h1 style={{ fontSize: "1.8rem", fontWeight: "700" }}>📊 Stats Dashboard</h1>
        <p style={{ color: "#64748b", marginTop: "0.3rem" }}>Computed from {totalActivities} activities</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "1rem", marginBottom: "1.5rem" }}>
        <StatCard label="Total Activities" value={totalActivities} testId="total-activities" color="#8b5cf6" icon="🏋️" />
        <StatCard label="Goal Achieved" value={goalAchievedCount} testId="goal-achieved" color="#22c55e" icon="✅" />
        <StatCard label="Goal Not Achieved" value={goalNotAchievedCount} testId="goal-not-achieved" color="#ef4444" icon="❌" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "1rem", marginBottom: "2rem" }}>
        <StatCard label="Total Steps" value={totalSteps.toLocaleString()} color="#f59e0b" icon="👟" />
        <StatCard label="Total Calories" value={`${totalCalories.toLocaleString()} kcal`} color="#ec4899" icon="🔥" />
        <StatCard label="Avg Workout" value={`${avgMinutes} min`} color="#06b6d4" icon="⏱" />
      </div>

      {totalActivities > 0 && (
        <div style={{ background: "#1e1e2f", border: "1px solid #2e2e3f", borderRadius: "12px", padding: "1.5rem", maxWidth: "600px" }}>
          <h3 style={{ marginBottom: "1rem", color: "#94a3b8", fontSize: "0.9rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
            Goal Achievement Rate
          </h3>
          <div style={{ display: "flex", borderRadius: "8px", overflow: "hidden", height: "28px", marginBottom: "0.8rem" }}>
            <div style={{ width: `${(goalAchievedCount / totalActivities) * 100}%`, background: "#22c55e" }} />
            <div style={{ width: `${(goalNotAchievedCount / totalActivities) * 100}%`, background: "#ef4444" }} />
          </div>
          <div style={{ display: "flex", gap: "1.5rem", fontSize: "0.88rem", color: "#94a3b8" }}>
            <span><span style={{ color: "#22c55e", fontWeight: "700" }}>{((goalAchievedCount / totalActivities) * 100).toFixed(1)}%</span> Achieved</span>
            <span><span style={{ color: "#ef4444", fontWeight: "700" }}>{((goalNotAchievedCount / totalActivities) * 100).toFixed(1)}%</span> Not Achieved</span>
          </div>
        </div>
      )}
    </div>
  );
};

const StatCard = ({ label, value, testId, color, icon }) => (
  <div style={{
    background: "#1e1e2f", border: "1px solid #2e2e3f",
    borderTop: `3px solid ${color}`, borderRadius: "12px",
    padding: "1.5rem", textAlign: "center",
  }}>
    <div style={{ fontSize: "1.8rem", marginBottom: "0.5rem" }}>{icon}</div>
    <div data-testid={testId} style={{ fontSize: "2rem", fontWeight: "800", color, lineHeight: 1 }}>{value}</div>
    <div style={{ color: "#64748b", marginTop: "0.4rem", fontSize: "0.85rem" }}>{label}</div>
  </div>
);

export default Stats;