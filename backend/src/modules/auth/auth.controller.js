import * as authService from "./auth.service.js";

const avatarPath = (req) => req.file?.path;

export const registerStudent = async (req, res) => {
  const user = await authService.registerStudent(req.valid.body, avatarPath(req));
  res.status(201).json({ success: true, message: "Registration successful. You can now log in.", data: user });
};

export const registerSupervisor = async (req, res) => {
  const user = await authService.registerSupervisor(req.valid.body, avatarPath(req));
  res.status(201).json({
    success: true,
    message: "Registration received. You can log in once the FYP office approves your profile.",
    data: user,
  });
};

export const login = async (req, res) => {
  const result = await authService.login(req.valid.body);
  res.json({ success: true, message: "Login successful", data: result });
};

export const me = async (req, res) => {
  res.json({ success: true, data: await authService.getProfile(req.user.id) });
};
