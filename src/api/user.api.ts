import { http } from "./http";
import { Role, User } from "../types/models";

interface AuthResponse {
  user: User;
  token: string;
}

export const userApi = {
  login: async (email: string, password: string) => {
    const { data } = await http.post<AuthResponse>("/auth/login", { email, password });
    return data;
  },
  register: async (name: string, email: string, password: string, role: Role = "USER") => {
    const { data } = await http.post<AuthResponse>("/auth/register", {
      name,
      email,
      password,
      role
    });
    return data;
  },
  me: async () => {
    const { data } = await http.get<User>("/auth/me");
    return data;
  }
};

