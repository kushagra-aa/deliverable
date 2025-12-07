export type UserRoleEnum = "ADMIN" | "BUSINESS" | "DRIVER";

export type UserResponseType = {
  id: number;
  username: string;
  email: string;
  role: UserRoleEnum;
};

export type LoginResponseType = {
  refresh: string;
  access: string;
  user: UserResponseType;
};
