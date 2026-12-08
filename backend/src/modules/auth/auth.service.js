import bcrypt from "bcryptjs";
import { prisma } from "../../config/db.js";
import { ApiError } from "../../utils/ApiError.js";
import { signAccessToken } from "../../utils/jwt.js";
import { toUserDto } from "../../utils/serializers.js";

const SALT_ROUNDS = 12;
const withProfiles = { studentProfile: true, supervisorProfile: true };
const ROLE_LABEL = { ADMIN: "Admin", SUPERVISOR: "Supervisor", STUDENT: "Student" };

export const registerStudent = async (data, avatarPath) => {
  const { fullName, email, password, phone, rollNumber, program, semester } = data;
  const user = await prisma.user.create({
    data: {
      fullName,
      email,
      phone,
      avatarPath,
      passwordHash: await bcrypt.hash(password, SALT_ROUNDS),
      role: "STUDENT",
      status: "APPROVED",
      studentProfile: { create: { rollNumber, program, semester } },
    },
    include: withProfiles,
  });
  return toUserDto(user);
};

export const registerSupervisor = async (data, avatarPath) => {
  const { fullName, email, password, phone, employeeId, designation, department, expertise } = data;
  const user = await prisma.user.create({
    data: {
      fullName,
      email,
      phone,
      avatarPath,
      passwordHash: await bcrypt.hash(password, SALT_ROUNDS),
      role: "SUPERVISOR",
      status: "PENDING", // the FYP office must approve the profile first
      supervisorProfile: {
        create: { employeeId, designation, expertise, ...(department && { department }) },
      },
    },
    include: withProfiles,
  });
  return toUserDto(user);
};

export const login = async ({ email, password, role }) => {
  const user = await prisma.user.findUnique({ where: { email }, include: withProfiles });

  // Same message for unknown email and wrong password, so emails can't be probed.
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    throw ApiError.unauthorized("Invalid email or password");
  }
  if (user.role !== role) {
    throw ApiError.unauthorized(`This account is not registered as ${ROLE_LABEL[role]}`);
  }
  if (user.status === "PENDING") {
    throw ApiError.forbidden("Your profile is awaiting approval from the FYP office");
  }
  if (user.status === "REJECTED") {
    const reason = user.supervisorProfile?.rejectionReason;
    throw ApiError.forbidden(`Your registration was not approved${reason ? `: ${reason}` : ""}`);
  }

  return { token: signAccessToken(user), user: toUserDto(user) };
};

export const getProfile = async (userId) => {
  const user = await prisma.user.findUnique({ where: { id: userId }, include: withProfiles });
  return toUserDto(user);
};
