// Shape database rows into API responses. Never expose passwordHash.

const fileUrl = (path) => (path ? `/${path.replace(/\\/g, "/")}` : null);

export const toUserDto = (user) => {
  if (!user) return null;
  return {
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    role: user.role,
    status: user.status,
    phone: user.phone,
    avatarUrl: fileUrl(user.avatarPath),
    createdAt: user.createdAt,
    studentProfile: user.studentProfile
      ? {
          rollNumber: user.studentProfile.rollNumber,
          program: user.studentProfile.program,
          semester: user.studentProfile.semester,
        }
      : undefined,
    supervisorProfile: user.supervisorProfile
      ? {
          employeeId: user.supervisorProfile.employeeId,
          designation: user.supervisorProfile.designation,
          department: user.supervisorProfile.department,
          expertise: user.supervisorProfile.expertise,
          maxGroups: user.supervisorProfile.maxGroups,
          reviewedAt: user.supervisorProfile.reviewedAt,
          rejectionReason: user.supervisorProfile.rejectionReason,
        }
      : undefined,
  };
};

export const toProposalDto = (p) => ({
  id: p.id,
  title: p.title,
  domain: p.domain,
  abstract: p.abstract,
  status: p.status,
  feedback: p.feedback,
  documentName: p.documentName,
  documentUrl: fileUrl(p.documentPath),
  createdAt: p.createdAt,
  reviewedAt: p.reviewedAt,
  student: p.student
    ? {
        id: p.student.id,
        fullName: p.student.fullName,
        email: p.student.email,
        rollNumber: p.student.studentProfile?.rollNumber,
      }
    : undefined,
  supervisor: p.supervisor ? { id: p.supervisor.id, fullName: p.supervisor.fullName } : undefined,
});
