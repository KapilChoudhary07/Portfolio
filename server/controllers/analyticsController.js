const Visitor = require("../models/Visitor");
const Project = require("../models/Project");
const Skill = require("../models/Skill");
const Contact = require("../models/Contact");

// Track portfolio visit - Public
const trackVisit = async (req, res) => {
  try {
    const page = String(req.body.page || "/").slice(0, 200);

    await Visitor.create({ page });

    res.status(201).json({
      success: true,
      message: "Visit tracked successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get analytics - Admin only
const getAnalytics = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const lastSevenDays = new Date();
    lastSevenDays.setDate(lastSevenDays.getDate() - 7);

    const [
      totalViews,
      todayViews,
      weeklyViews,
      totalProjects,
      totalSkills,
      totalMessages,
      newMessages,
      popularPages
    ] = await Promise.all([
      Visitor.countDocuments(),
      Visitor.countDocuments({ createdAt: { $gte: today } }),
      Visitor.countDocuments({ createdAt: { $gte: lastSevenDays } }),
      Project.countDocuments(),
      Skill.countDocuments(),
      Contact.countDocuments(),
      Contact.countDocuments({ status: "new" }),
      Visitor.aggregate([
        {
          $group: {
            _id: "$page",
            views: { $sum: 1 }
          }
        },
        { $sort: { views: -1 } },
        { $limit: 5 }
      ])
    ]);

    res.status(200).json({
      success: true,
      analytics: {
        totalViews,
        todayViews,
        weeklyViews,
        totalProjects,
        totalSkills,
        totalMessages,
        newMessages,
        popularPages
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  trackVisit,
  getAnalytics
};