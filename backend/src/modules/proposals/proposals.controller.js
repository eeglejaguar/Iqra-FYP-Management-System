import * as service from "./proposals.service.js";

export const create = async (req, res) => {
  const data = await service.create(req.user.id, req.valid.body, req.file);
  res.status(201).json({ success: true, message: "Proposal submitted for review", data });
};

export const list = async (req, res) => {
  res.json({ success: true, data: await service.list(req.user) });
};

export const review = async (req, res) => {
  const data = await service.review(req.user, req.valid.params.id, req.valid.body);
  res.json({ success: true, message: "Proposal reviewed", data });
};
