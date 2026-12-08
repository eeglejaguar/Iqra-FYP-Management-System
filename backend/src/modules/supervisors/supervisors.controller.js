import * as service from "./supervisors.service.js";

export const listApproved = async (_req, res) => {
  res.json({ success: true, data: await service.listApproved() });
};

export const listForAdmin = async (req, res) => {
  res.json({ success: true, data: await service.listForAdmin(req.valid.query) });
};

export const approve = async (req, res) => {
  const data = await service.approve(req.valid.params.id, req.user.id);
  res.json({ success: true, message: `${data.fullName} approved`, data });
};

export const reject = async (req, res) => {
  const data = await service.reject(req.valid.params.id, req.user.id, req.valid.body.reason);
  res.json({ success: true, message: `${data.fullName} rejected`, data });
};
