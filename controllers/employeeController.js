const { Op } = require('sequelize');
const Employee = require('../models/Employee');

const departments = [
  'Human Resources', 'Finance', 'Information Technology',
  'Marketing', 'Sales', 'Operations', 'Customer Service', 'Administration'
];

const fields = [
  'Employeecode', 'Firstname', 'Lastname', 'Gender', 'Dateofbirth',
  'Email', 'Phone', 'Department', 'Position', 'Salary', 'hiredDate', 'address'
];

function cleanForm(body) {
  return Object.fromEntries(fields.map(key => [key, String(body[key] || '').trim()]));
}

function validateEmployee(data) {
  for (const field of fields) {
    if (!data[field]) return `${field} is required.`;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.Email)) return 'Enter a valid email address.';
  if (!['Male', 'Female', 'Other'].includes(data.Gender)) return 'Select a valid gender.';
  if (!/^\d+(\.\d{1,2})?$/.test(data.Salary) || Number(data.Salary) <= 0) {
    return 'Salary must be a positive number with up to two decimal places.';
  }

  const dob = new Date(`${data.Dateofbirth}T00:00:00`);
  const hired = new Date(`${data.hiredDate}T00:00:00`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (Number.isNaN(dob.getTime())) return 'Enter a valid date of birth.';
  if (dob >= today) return 'Date of birth must be in the past.';
  if (Number.isNaN(hired.getTime())) return 'Enter a valid hire date.';
  if (hired > today) return 'Hire date cannot be in the future.';
  return null;
}

function errorMessage(error) {
  if (error.name === 'SequelizeUniqueConstraintError') {
    return 'Employee code, email or phone number already exists.';
  }
  if (error.name === 'SequelizeValidationError') {
    return error.errors.map(item => item.message).join(' ');
  }
  return error.message || 'Something went wrong. Please try again.';
}

async function index(req, res) {
  try {
    const q = String(req.query.q || '').trim();
    const where = q ? {
      [Op.or]: [
        { Employeecode: { [Op.like]: `%${q}%` } },
        { Firstname: { [Op.like]: `%${q}%` } },
        { Lastname: { [Op.like]: `%${q}%` } },
        { Email: { [Op.like]: `%${q}%` } },
        { Department: { [Op.like]: `%${q}%` } },
        { Position: { [Op.like]: `%${q}%` } }
      ]
    } : {};
    const employees = await Employee.findAll({ where, order: [['createdAt', 'DESC']] });
    res.render('employees/index', {
      employees, departments, q, editEmployee: null, form: {},
      error: null, success: req.query.success || null
    });
  } catch (error) {
    res.status(500).render('employees/index', {
      employees: [], departments, q: '', editEmployee: null, form: {},
      error: errorMessage(error), success: null
    });
  }
}

async function create(req, res) {
  const form = cleanForm(req.body);
  const validationError = validateEmployee(form);
  try {
    if (validationError) throw new Error(validationError);
    await Employee.create(form);
    res.redirect('/employees?success=' + encodeURIComponent('Employee saved successfully.'));
  } catch (error) {
    const employees = await Employee.findAll().catch(() => []);
    res.status(400).render('employees/index', {
      employees, departments, q: '', editEmployee: null, form,
      error: errorMessage(error), success: null
    });
  }
}

async function editForm(req, res) {
  try {
    const editEmployee = await Employee.findByPk(req.params.code);
    if (!editEmployee) return res.status(404).redirect('/employees?success=' + encodeURIComponent('Employee not found.'));
    const employees = await Employee.findAll({ order: [['createdAt', 'DESC']] });
    res.render('employees/index', {
      employees, departments, q: '', editEmployee,
      form: editEmployee.toJSON(), error: null, success: null
    });
  } catch (error) {
    res.status(500).send('Unable to load employee: ' + errorMessage(error));
  }
}

async function update(req, res) {
  const form = cleanForm(req.body);
  try {
    const employee = await Employee.findByPk(req.params.code);
    if (!employee) throw new Error('Employee record was not found.');
    if (form.Employeecode !== req.params.code) throw new Error('Employee code cannot be changed.');
    const validationError = validateEmployee(form);
    if (validationError) throw new Error(validationError);
    await employee.update(form);
    res.redirect('/employees?success=' + encodeURIComponent('Employee updated successfully.'));
  } catch (error) {
    const employees = await Employee.findAll().catch(() => []);
    const editEmployee = await Employee.findByPk(req.params.code).catch(() => null);
    res.status(400).render('employees/index', {
      employees, departments, q: '', editEmployee, form,
      error: errorMessage(error), success: null
    });
  }
}

async function destroy(req, res) {
  try {
    const deleted = await Employee.destroy({ where: { Employeecode: req.params.code } });
    const message = deleted ? 'Employee deleted successfully.' : 'Employee record not found.';
    res.redirect('/employees?success=' + encodeURIComponent(message));
  } catch (error) {
    res.redirect('/employees?success=' + encodeURIComponent(errorMessage(error)));
  }
}

module.exports = { index, create, editForm, update, destroy };
