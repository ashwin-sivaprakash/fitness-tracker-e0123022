export const isValidActivity = (item) => {
  if (!item || typeof item !== "object") return false;
  if (item.activityId === undefined || item.activityId === null) return false;
  if (typeof item.name !== "string" || item.name.trim() === "") return false;
  if (isNaN(Number(item.steps)) || Number(item.steps) < 0) return false;
  if (isNaN(Number(item.caloriesBurned)) || Number(item.caloriesBurned) < 0) return false;
  if (isNaN(Number(item.workoutMinutes)) || Number(item.workoutMinutes) < 0) return false;
  const goal = item.goalAchieved;
  if (goal !== true && goal !== false && goal !== "true" && goal !== "false") return false;
  if (!item.date || isNaN(new Date(item.date).getTime())) return false;
  return true;
};

export const normaliseActivity = (item) => ({
  ...item,
  steps: Number(item.steps),
  caloriesBurned: Number(item.caloriesBurned),
  workoutMinutes: Number(item.workoutMinutes),
  goalAchieved: item.goalAchieved === true || item.goalAchieved === "true",
  name: String(item.name).trim(),
});

export const cleanActivities = (data) => {
  if (!Array.isArray(data)) return [];
  return data.filter(isValidActivity).map(normaliseActivity);
};