const memberService = require("../services/memberService");

const createMember = async (req, res, next) => {
  try {
    const member = await memberService.createMember(req.body);
    res.status(201).json(member);
  } catch (error) {
    next(error);
  }
};

const getAllMembers = async (req, res, next) => {
  try {
    const { page, limit, committeeId } = req.query;

    const result = await memberService.getAllMembers({
      page: Number(page) || 1,
      limit: Number(limit) || 10,
      committeeId,
    });

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

const getMemberById = async (req, res, next) => {
  try {
    const member = await memberService.getMemberById(req.params.id);
    if (!member) return res.status(404).json({ message: "Member not found" });
    res.status(200).json(member);
  } catch (error) {
    next(error);
  }
};

const updateMember = async (req, res, next) => {
  try {
    const existing = await memberService.getMemberById(req.params.id);
    if (!existing) return res.status(404).json({ message: "Member not found" });

    const member = await memberService.updateMember(req.params.id, req.body);
    res.status(200).json(member);
  } catch (error) {
    next(error);
  }
};

const deleteMember = async (req, res, next) => {
  try {
    const existing = await memberService.getMemberById(req.params.id);
    if (!existing) return res.status(404).json({ message: "Member not found" });

    await memberService.deleteMember(req.params.id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

const bulkImport = async (req, res, next) => {
  try {
    // Validate file exists
    if (!req.file) {
      return res.status(400).json({ message: "No CSV file provided" });
    }

    // Get committeeId from request body
    const { committeeId } = req.body;
    if (!committeeId) {
      return res.status(400).json({ message: "committeeId is required" });
    }

    // Import members from CSV buffer
    const result = await memberService.importMembersFromCSV(
      req.file.buffer,
      committeeId
    );

    res.status(200).json({
      message: "Bulk import completed",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createMember,
  getAllMembers,
  getMemberById,
  updateMember,
  deleteMember,
  bulkImport,
};
