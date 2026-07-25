import customerapiClient from "./apiClientv1";

export const login = async ({ email, password }) => {
  const res = await customerapiClient.post("/users/login", { email, password });
  return { token: res.token, user: res.data.user };
};

export const signup = async ({ name, email, password, passwordConfirm }) => {
  const res = await customerapiClient.post("/users/signup", {
    name,
    email,
    password,
    passwordConfirm,
  });
  return { token: res.token, user: res.data.user };
};

export const logout = async () => {
  await customerapiClient.get("/users/logout");
};

export const getMe = async () => {
  const res = await customerapiClient.get("/users/me");
  return res.data.user;
};

export const updateMe = async (data) => {
  const res = await customerapiClient.patch("/users/updateMe", data);
  return res.data.user;
};
