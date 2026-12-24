const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Employee = sequelize.define('Employee', {
  Employeecode: {
    type: DataTypes.STRING(30),
    primaryKey: true,
    allowNull: false,
    validate: { notEmpty: { msg: 'Employee code is required.' } }
  },
  Firstname: {
    type: DataTypes.STRING(60),
    allowNull: false,
    validate: { notEmpty: { msg: 'First name is required.' } }
  },
  Lastname: {
    type: DataTypes.STRING(60),
    allowNull: false,
    validate: { notEmpty: { msg: 'Last name is required.' } }
  },
  Gender: {
    type: DataTypes.ENUM('Male', 'Female',),
    allowNull: false,
    validate: { isIn: { args: [['Male', 'Female',]], msg: 'Choose a valid gender.' } }
  },
  Dateofbirth: {
    type: DataTypes.DATEONLY,
    allowNull: false,
    validate: {
      isDate: { msg: 'Enter a valid date of birth.' },
      isBefore(value) {
        if (value && new Date(`${value}T00:00:00`) >= new Date(new Date().toDateString())) {
          throw new Error('Date of birth must be in the past.');
        }
      }
    }
  },
  Email: {
    type: DataTypes.STRING(120),
    allowNull: false,
    unique: true,
    validate: { notEmpty: true, isEmail: { msg: 'Enter a valid email address.' } }
  },
  Phone: {
    type: DataTypes.STRING(25),
    allowNull: false,
    unique: true,
    validate: { notEmpty: { msg: 'Phone number is required.' } }
  },
  Department: {
    type: DataTypes.STRING(60),
    allowNull: false,
    validate: { notEmpty: { msg: 'Department is required.' } }
  },
  Position: {
    type: DataTypes.STRING(80),
    allowNull: false,
    validate: { notEmpty: { msg: 'Position is required.' } }
  },
  Salary: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false,
    validate: {
      isDecimal: { msg: 'Salary must be numeric.' },
      min: { args: [0.01], msg: 'Salary must be greater than zero.' }
    }
  },
  hiredDate: {
    type: DataTypes.DATEONLY,
    allowNull: false,
    validate: { isDate: { msg: 'Enter a valid hire date.' } }
  },
  address: {
    type: DataTypes.STRING(255),
    allowNull: false,
    validate: { notEmpty: { msg: 'Address is required.' } }
  }
}, { tableName: 'employees', timestamps: true });

module.exports = Employee;
