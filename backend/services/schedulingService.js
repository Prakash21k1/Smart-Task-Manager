export function calculateOptimalSchedule(estimatedHours) {
  const now = new Date();
  const workingHoursStart = 9; // 9 AM
  const workingHoursEnd = 17; // 5 PM
  
  // Simple scheduling algorithm
  let suggestedDate = new Date(now);
  let currentHour = now.getHours();

  // If current time is outside working hours, suggest next working day
  if (currentHour < workingHoursStart || currentHour >= workingHoursEnd) {
    suggestedDate.setDate(suggestedDate.getDate() + 1);
    suggestedDate.setHours(workingHoursStart, 0, 0, 0);
  }

  // If task is longer than remaining hours in the day, suggest next day
  const remainingHoursToday = workingHoursEnd - currentHour;
  if (estimatedHours > remainingHoursToday) {
    suggestedDate.setDate(suggestedDate.getDate() + 1);
    suggestedDate.setHours(workingHoursStart, 0, 0, 0);
  }

  // Format the suggestion
  const endTime = new Date(suggestedDate);
  endTime.setHours(suggestedDate.getHours() + estimatedHours);

  return {
    suggestedStartDate: suggestedDate,
    suggestedEndDate: endTime,
    estimatedHours
  };
}