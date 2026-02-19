const users = new Map();

export const createUser = async (email, hashedPassword) => {
  const id = Date.now().toString();
  const user = {
    id,
    email,
    password: hashedPassword,
    createdAt: new Date().toISOString()
  };
  users.set(id, user);
  return { id, email, createdAt: user.createdAt };
};

export const findUserByEmail = (email) => {
  return Array.from(users.values()).find(u => u.email.toLowerCase() === email.toLowerCase());
};

export const findUserById = (id) => {
  return users.get(id) || null;
};

