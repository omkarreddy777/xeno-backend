export const parseDateRange = (query) => {
  const { start, end } = query;

  let startDate;
  let endDate;

  if (start) {
    const d = new Date(start);
    if (!isNaN(d.getTime())) startDate = d;
  }

  if (end) {
    const d = new Date(end);
    if (!isNaN(d.getTime())) endDate = d;
  }

  return { startDate, endDate };
};
