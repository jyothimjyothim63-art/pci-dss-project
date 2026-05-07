export const getUsers = () => JSON.parse(localStorage.getItem("users")) || [];

export const registerUser = (user) => {
  const users = getUsers();
  users.push(user);
  localStorage.setItem("users", JSON.stringify(users));
};

export const loginUser = (email, password) => {
  return getUsers().find(u => u.email === email && u.password === password);
};

export const getRecords = () => JSON.parse(localStorage.getItem("records")) || [];

export const createRecord = (record) => {
  const records = getRecords();
  records.push({ ...record, id: Date.now() });
  localStorage.setItem("records", JSON.stringify(records));
};

export const deleteRecord = (id) => {
  localStorage.setItem("records", JSON.stringify(getRecords().filter(r => r.id !== id)));
};

export const getStats = () => {
  const r = getRecords();
  return {
    total: r.length,
    active: r.filter(x => x.status === "Active").length,
    pending: r.filter(x => x.status === "Pending").length,
    completed: r.filter(x => x.status === "Completed").length,
  };
};