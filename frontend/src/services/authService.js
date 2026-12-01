const USERS = [
  {
    id: 1,
    username: "---",
    password: "---",
    fullName: "---",
    role: "receptionist"
  },
  {
    id: 2,
    username: "---",
    password: "---",
    fullName: "---",
    role: "receptionist"
  },
  {
    id: 3,
    username: "---",
    password: "---",
    fullName: "---",
    role: "receptionist"
  },
  {
    id: 4,
    username: "---",
    password: "---",
    fullName: "---",
    role: "receptionist"
  },
  {
    id: 5,
    username: "---",
    password: "---",
    fullName: "---",
    role: "receptionist"
  },
  {
    id: 6,
    username: "---",
    password: "---",
    fullName: "---",
    role: "receptionist"
  },
  {
    id:7 ,
    username: "---",
    password: "---",
    fullName: "---",
    role: "admin"
  }
];

export function loginUser(username, password) {
  const user = USERS.find(
    (item) => item.username === username && item.password === password
  );

  if (!user) {
    return null;
  }

  return {
    id: user.id,
    username: user.username,
    fullName: user.fullName,
    role: user.role
  };
}

export function getAllUsers() {
  return USERS.map(({ password, ...rest }) => rest);
}