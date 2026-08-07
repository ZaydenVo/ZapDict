function groupHistoryByDate(historyList) {
  const groups = {
    Today: [],
    Yesterday: [],
    Older: [],
  };

  const now = new Date();
  const todayStr = now.toDateString();

  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  const yesterdayStr = yesterday.toDateString();

  historyList.forEach((item) => {
    const itemDate = new Date(item.searched_at);
    const itemDateStr = itemDate.toDateString();

    if (itemDateStr === todayStr) {
      groups.Today.push(item);
    } else if (itemDateStr === yesterdayStr) {
      groups.Yesterday.push(item);
    } else {
      groups.Older.push(item);
    }
  });

  return Object.keys(groups)
    .filter((key) => groups[key].length > 0)
    .map((key) => ({
      title: key,
      items: groups[key],
    }));
}

export default groupHistoryByDate;
