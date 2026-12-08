import { z } from "zod";

const email = z.string().trim().toLowerCase().email("Enter a valid email address");
const password = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .max(72, "Password is too long")
  .regex(/[A-Za-z]/, "Password must contain a letter")
  .regex(/[0-9]/, "Password must contain a number");
const optionalText = (max) =>
  z.preprocess((v) => (v === "" ? undefined : v), z.string().trim().max(max).optional());

const base = {
  fullName: z.string().trim().min(3, "Full name is required").max(120),
  email,
  password,
  phone: optionalText(20),
};

export const registerStudentSchema = z.object({
  ...base,
  rollNumber: z.string().trim().toUpperCase().min(3, "Roll number is required").max(30),
  program: z.string().trim().min(2, "Program is required").max(60),
  semester: z.preprocess(
    (v) => (v === "" || v == null ? undefined : v),
    z.coerce.number().int().min(1).max(12).optional(),
  ),
});

export const registerSupervisorSchema = z.object({
  ...base,
  employeeId: z.string().trim().toUpperCase().min(2, "Employee ID is required").max(30),
  designation: z.string().trim().min(2, "Designation is required").max(60),
  department: optionalText(80),
  expertise: optionalText(255),
});

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Password is required"),
  role: z
    .string()
    .transform((r) => r.toUpperCase())
    .pipe(z.enum(["ADMIN", "SUPERVISOR", "STUDENT"], { message: "Select a valid role" })),
});
