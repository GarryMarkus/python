export function resumeDay(days, checked) {
  const unfinished = days.filter((day) =>
    day.checklistIds.some((id) => !checked.has(id))
  );
  return (
    unfinished.find((day) => day.checklistIds.some((id) => checked.has(id))) ??
    unfinished[0] ??
    days.at(-1)
  );
}
