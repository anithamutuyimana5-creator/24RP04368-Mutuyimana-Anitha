const express = require('express');
const router = express.Router();
const employeeController = require('../controllers/employeeController');

router.get('/', employeeController.index);                 // Read + Search
router.post('/', employeeController.create);               // Create
router.get('/:code/edit', employeeController.editForm);    // Load record for editing
router.put('/:code', employeeController.update);           // Update
router.delete('/:code', employeeController.destroy);       // Delete

module.exports = router;
