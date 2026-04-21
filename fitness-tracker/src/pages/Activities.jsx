import React from "react";
import { useAppContext } from "../context/AppContext";
import ActivityCard from "../components/ActivityCard";
import { LoadingSpinner, ErrorMessage } from "../components/StatusComponents";

const Activities = () => {
  const { state } = useAppContext();
  const { activities, loading, error } = state;

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div style={{ padding: "2rem" }}>
      <div style={{ marginBottom: "1.8rem" }}>
        <h1 style={{ fontSize: "1.8rem", fontWeight: "700" }}>🏃 All Activities</h1>
        <p style={{ color: "#64748b", marginTop: "0.3rem" }}>{activities.length} activities loaded</p>
      </div>
      {activities.length === 0 ? (
        <p style={{ color: "#64748b", fontStyle: "italic" }}>No valid activities found.</p>
      ) : (
        activities.map((activity) => (
          <ActivityCard key={activity.activityId} activity={activity} />
        ))
      )}
    </div>
  );
};

export default Activities;