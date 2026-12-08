import { prisma } from "../../config/db.js";
import { ApiError } from "../../utils/ApiError.js";
import { toUserDto } from "../../utils/serializers.js";

/** Approved supervisors, for dropdowns (e.g. the proposal form). */
export const listApproved = async () => {
  const rows = await prisma.user.findMany({
    where: { role: "SUPERVISOR", status: "APPROVED" },
    include: { supervisorProfile: true },
    orderBy: { fullName: "asc" },
  });
  return rows.map((u) => ({
    id: u.id,
    fullName: u.fullName,
    designation: u.supervisorProfile?.designation,
    expertise: u.supervisorProfile?.expertise,
  }));
};

/** All supervisor registrations for the admin approval screen. */
export const listForAdmin = async ({ status }) => {
  const rows = await prisma.user.findMany({
    where: { role: "SUPERVISOR", ...(status && { status }) },
    include: { supervisorProfile: true },
    orderBy: [{ status: "asc" }, { createdAt: "desc" }],
  });
  return rows.map(toUserDto);
};

const review = async (id, adminId, status, rejectionReason = null) => {
  const user = await prisma.user.findFirst({ where: { id, role: "SUPERVISOR" } });
  if (!user) throw ApiError.notFound("Supervisor not found");

  const updated = await prisma.user.update({
    where: { id },
    data: {
      status,
      supervisorProfile: {
        update: { reviewedById: adminId, reviewedAt: new Date(), rejectionReason },
      },
    },
    include: { supervisorProfile: true },
  });
  return toUserDto(updated);
};

export const approve = (id, adminId) => review(id, adminId, "APPROVED");
export const reject = (id, adminId, reason) => review(id, adminId, "REJECTED", reason);
