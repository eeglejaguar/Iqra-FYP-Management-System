import { prisma } from "../../config/db.js";
import { ApiError } from "../../utils/ApiError.js";
import { toProposalDto } from "../../utils/serializers.js";

const include = {
  student: { include: { studentProfile: true } },
  supervisor: true,
};

export const create = async (studentId, data, file) => {
  const supervisor = await prisma.user.findFirst({
    where: { id: data.supervisorId, role: "SUPERVISOR", status: "APPROVED" },
  });
  if (!supervisor) throw ApiError.badRequest("Selected supervisor is not available");

  // One live proposal per student at a time.
  const active = await prisma.proposal.findFirst({
    where: { studentId, status: { in: ["PENDING", "APPROVED"] } },
  });
  if (active) {
    throw ApiError.conflict(
      active.status === "APPROVED"
        ? "You already have an approved proposal"
        : "You already have a proposal awaiting review",
    );
  }

  const proposal = await prisma.proposal.create({
    data: {
      title: data.title,
      domain: data.domain,
      abstract: data.abstract,
      supervisorId: data.supervisorId,
      studentId,
      documentPath: file?.path,
      documentName: file?.originalname,
    },
    include,
  });
  return toProposalDto(proposal);
};

/** Students see their own, supervisors see ones addressed to them, admin sees all. */
export const list = async (user) => {
  const where =
    user.role === "STUDENT"
      ? { studentId: user.id }
      : user.role === "SUPERVISOR"
        ? { supervisorId: user.id }
        : {};
  const rows = await prisma.proposal.findMany({ where, include, orderBy: { createdAt: "desc" } });
  return rows.map(toProposalDto);
};

export const review = async (user, id, { status, feedback }) => {
  const proposal = await prisma.proposal.findUnique({ where: { id } });
  if (!proposal) throw ApiError.notFound("Proposal not found");
  if (user.role === "SUPERVISOR" && proposal.supervisorId !== user.id) {
    throw ApiError.forbidden("This proposal is not assigned to you");
  }
  if (proposal.status !== "PENDING") {
    throw ApiError.conflict("This proposal has already been reviewed");
  }

  const updated = await prisma.proposal.update({
    where: { id },
    data: { status, feedback, reviewedAt: new Date() },
    include,
  });
  return toProposalDto(updated);
};
