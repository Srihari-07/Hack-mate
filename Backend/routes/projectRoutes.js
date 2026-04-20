const express = require('express');
const router = express.Router();

const {createProject, getProjects }= require('../controllers/projectController')  // Importing the Route Logic (Controller)


// Defining the routes and linking them to controllers :

// This route handles "POST" requests to create a new project
router.post('/add',createProject);

// This route handles "GET" requests to fetch all projects
router.get('/all', getProjects);


module.exports = router;
