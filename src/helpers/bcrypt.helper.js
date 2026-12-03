import bcrypt from "bcrypt";

export const encriptarPassword = async (password) => {
  const saltRounds = 10;
  return await bcrypt.hash(password, saltRounds);
};

export const compararPassword = async (password, passwordHash) => {
  return await bcrypt.compare(password, passwordHash);
};
