const prisma = require("../config/DB");


// CREATE Committee
async function createCommittee(req, res) {
  try {
    const { name, description } = req.body;

    const committee = await prisma.committee.create({
      data: {
        name,
        description,
      },
    });

    res.status(201).json(committee);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}


// GET ALL Committees
async function getAllCommittees(req, res) {
  try {
    const committees = await prisma.committee.findMany({
      include: {
        members: true, 
      },
    });

    res.json(committees);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}


// GET Committee BY ID
async function getCommitteeById(req, res) {
  try {
    const { id } = req.params;

    const committee = await prisma.committee.findUnique({
      where: { id },
      include: {
        members: true,
      },
    });

    if (!committee) {
      return res.status(404).json({ message: "Committee not found" });
    }

    res.json(committee);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}


// UPDATE Committee
async function updateCommittee(req, res) {
  try {
    const { id } = req.params;
    const { name, description } = req.body;

    const committee = await prisma.committee.update({
      where: { id },
      data: {
        name,
        description,
      },
    });

    res.json(committee);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}


// DELETE Committee
async function deleteCommittee(req, res) {
  try {
    const { id } = req.params;

    await prisma.committee.delete({
      where: { id },
    });

    res.json({ message: "Committee deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}


// EXPORT
module.exports = {
  createCommittee,
  getAllCommittees,
  getCommitteeById,
  updateCommittee,
  deleteCommittee,
};