import bcrypt from 'bcryptjs';

export const hashPass = (password: string): string => {
  return bcrypt.hashSync(password, 10);
};

export const comparePass = (input: string, hash: string): boolean => {
  return bcrypt.compareSync(input, hash);
};
