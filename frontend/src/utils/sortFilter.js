
export function applySearch(contacts, q) {
  const query = q.trim().toLowerCase();
  if (!query) return contacts;

  return contacts.filter((c) => {
    const hay = `${c.firstName ?? ""} ${c.lastName ?? ""} ${c.email ?? ""} ${c.phone ?? ""}`.toLowerCase();
    return hay.includes(query);
  });
}

export function applyFilter(contacts, filter) {
  const arr = [...contacts];

  if (filter === "FIRSTNAME_AZ") {
    arr.sort((a, b) => (a.firstName ?? "").localeCompare(b.firstName ?? ""));
  } else if (filter === "LASTNAME_AZ") {
    arr.sort((a, b) => (a.lastName ?? "").localeCompare(b.lastName ?? ""));
  } else if (filter === "OLDEST_FIRST") {
    arr.sort((a, b) => {
      const da = a.createdAt ? new Date(a.createdAt).getTime() : a.id;
      const db = b.createdAt ? new Date(b.createdAt).getTime() : b.id;
      return da - db;
    });
  }
  return arr;
}
