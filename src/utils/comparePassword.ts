import bcrypt from "bcryptjs";

export const comparePassword = async (password: string, hash: string) => {
  return bcrypt.compare(password, hash);
};
