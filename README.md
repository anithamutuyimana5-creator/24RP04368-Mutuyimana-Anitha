# Employee Management System (MVC)

## Task 1: Project setup and configuration
This project uses Node.js, npm, Express.js, Sequelize ORM, mysql2 and EJS. It follows MVC:
- `config/` database configuration
- `models/` Sequelize Employee model
- `controllers/` request handling and business logic
- `routes/` application endpoints
- `views/` EJS user interface
- `public/` CSS and client-side JavaScript
- `server.js` Express server entry point

## Task 2: Database and model
Create the MySQL database in phpMyAdmin or MySQL:
```sql
CREATE DATABASE employee_db;
```
The Sequelize model defines all 12 requested attributes. Employee code is the primary key. Email and Phone are unique. Salary is DECIMAL(12,2), and the two dates use DATEONLY. `server.js` authenticates the database connection and runs `sequelize.sync()`.

## Task 3: User interface and CRUD
- Create: POST `/employees`
- Read/search: GET `/employees`
- Load record for editing: GET `/employees/:code/edit`
- Update: PUT `/employees/:code`
- Delete: DELETE `/employees/:code`
The form includes gender radio buttons, department dropdown, suitable input types and Save/Update/Clear/Search controls. The table includes Edit and Delete actions. Search displays matching employees or a no-results message.

## Validation and error handling
Client and server validation check required fields, email format, positive salary, valid date of birth and hire date. Sequelize validates the model, and duplicate employee code/email/phone errors are handled with readable messages. Delete asks for confirmation.

## Run the application
1. Install Node.js and start MySQL in XAMPP.
2. Create database `employee_db`.
3. Copy `.env.example` to `.env` and update DB credentials.
4. In terminal run:
   ```bash
   npm install
   npm start
   ```
5. Visit `http://localhost:3000`.

The `employees` table is created automatically by Sequelize after a successful connection.
