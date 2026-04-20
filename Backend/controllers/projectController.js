const Project = require('../models/Project'); // Import your blueprint

// @desc    Get all projects
// @route   GET /api/projects/all
exports.getProjects = async (req, res) => {
    try {
        const projects = await Project.find();
        res.status(200).json(projects);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// @desc    Create a new project
// @route   POST /api/projects/add
exports.createProject = async (req, res) => {
    try {
        const newProject = new Project({
            title: req.body.title,
            description: req.body.description,
            skillsRequired: req.body.skillsRequired,
            creator: req.body.creator
        });
        const savedProject = await newProject.save();
        res.status(201).json(savedProject);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};
