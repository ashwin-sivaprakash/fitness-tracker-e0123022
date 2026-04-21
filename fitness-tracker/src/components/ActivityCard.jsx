import React from "react";
import { useNavigate } from "react-router-dom";

const ActivityCard = ({ activity }) => {
  const navigate = useNavigate();
  const achieved = activity.goalAchieved;

  return (
    <div
      data-testid="activity-item"
      onClick={() => navigate(`/activities/${activity.activityId}`)}
      style={{
        background: "#1e1e2f",
        border: "1px solid #2e2e3f",
        borderLeft: `4px solid ${achieved ? "#22c55e" : "#ef4444"}`,
        padding: "1.2rem 1.5rem",
        borderRadius: "12px",
        cursor: "pointer",
        marginBottom: "0.8rem",
        transition: "transform 0.15s ease",
      }}
      onMouseEnter={(e) => e.currentTarget.style.transform = "translateX(4px)"}
      onMouseLeave={(e) => e.currentTarget.style.transform = "translateX(0)"}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.6rem" }}>
        <span style={{ fontWeight: "600", fontSize: "1.05rem" }}>{activity.name}</span>
        <span style={{
          background: achieved ? "#14532d" : "#7f1d1d",
          color: achieved ? "#86efac" : "#fca5a5",
          padding: "0.2rem 0.7rem",
          borderRadius: "20px",
          fontSize: "0.78rem",
          fontWeight: "600",
        }}>
          {achieved ? "✓ Goal Achieved" : "✗ Not Achieved"}
        </span>
      </div>
      <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap", color: "#94a3b8", fontSize: "0.88rem" }}>
        <span>👟 {activity.steps.toLocaleString()} steps</span>
        <span>🔥 {activity.caloriesBurned} kcal</span>
        <span>⏱ {activity.workoutMinutes} min</span>
        <span>📅 {new Date(activity.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
      </div>
    </div>
  );
};

export default ActivityCard;