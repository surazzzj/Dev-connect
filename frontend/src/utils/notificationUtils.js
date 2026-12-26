export function groupNotifications(notifications) {
  const groups = {
    Today: [],
    Yesterday: [],
    Earlier: [],
  };

  const now = new Date();

  notifications.forEach((notification) => {
    const date = new Date(notification.createdAt);

    const diff =
      (now - date) / (1000 * 60 * 60 * 24);

    if (diff < 1) {
      groups.Today.push(notification);
    } else if (diff < 2) {
      groups.Yesterday.push(notification);
    } else {
      groups.Earlier.push(notification);
    }
  });

  return groups;
}