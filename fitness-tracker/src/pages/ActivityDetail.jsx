import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import { LoadingSpinner } from "../components/StatusComponents";

const ActivityDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state } = useAppContext();

  if (state.loading) return <LoadingSpinner />;

  const activity = state.activities.find(
    (a) => String(a.activityId) === String(id)
  );

  if (!activity) return (
    <div style={{ padding: "2rem" }}>
      <button onClick={() => navigate("/activities")} style={backBtn}>← Back</button>
      <p style={{ color: "#94a3b8", marginTop: "2rem" }}>Activity not found.</p>
    </div>
  );

  const achieved = activity.goalAchieved;
  const rows = [
    ["Activity ID", activity.activityId],
    ["Date", new Date(activity.date).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })],
    ["Steps", activity.steps.toLocaleString()],
    ["Calories Burned", `${activity.caloriesBurned} kcal`],
    ["Workout Duration", `${activity.workoutMinutes} minutes`],
    ["Goal Status", achieved ? "✅ Achieved" : "❌ Not Achieved"],
  ];

  return (
    <div style={{ padding: "2rem" }}>
      <button onClick={() => navigate(-1)} style={backBtn}>← Back</button>
      <div style={{
        marginTop: "1.5rem", background: "#1e1e2f",
        border: `1px solid ${achieved ? "#166534" : "#7f1d1d"}`,
        borderTop: `4px solid ${achieved ? "#22c55e" : "#ef4444"}`,
        borderRadius: "16px", padding: "2rem", maxWidth: "640px",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.5rem" }}>
          <h1 style={{ fontSize: "1.6rem", fontWeight: "700" }}>{activity.name}</h1>
          <span style={{
            background: achieved ? "#14532d" : "#7f1d1d",
            color: achieved ? "#86efac" : "#fca5a5",
            padding: "0.3rem 0.9rem", borderRadius: "20px", fontSize: "0.82rem", fontWeight: "600",
          }}>
            {achieved ? "Goal Achieved" : "Not Achieved"}
          </span>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <tbody>
            {rows.map(([label, value]) => (
              <tr key={label} style={{ borderBottom: "1px solid #2e2e3f" }}>
                <td style={{ padding: "0.85rem 0.5rem", color: "#64748b", width: "45%" }}>{label}</td>
                <td style={{ padding: "0.85rem 0.5rem", fontWeight: "600" }}>{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const backBtn = {
  padding: "0.55rem 1.2rem", background: "#2e2e3f", color: "#e2e8f0",
  border: "1px solid #3e3e5f", borderRadius: "8px", cursor: "pointer", fontWeight: "500",
};

export default ActivityDetail;