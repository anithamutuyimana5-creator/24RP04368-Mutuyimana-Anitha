require('dotenv').config();
const express = require('express');
const methodOverride = require('method-override');
const sequelize = require('./config/database');
const employeeRoutes = require('./routes/employeeRoutes');

const app = express();
app.set('view engine', 'ejs');
app.set('views', './views');

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static('public'));
app.use(methodOverride('_method'));

app.get('/', (req, res) => res.redirect('/employees'));
app.use('/employees', employeeRoutes);

app.use((req, res) => res.status(404).send('Page not found.'));
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send('Internal server error. Please try again later.');
});

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    await sequelize.authenticate();
    console.log('MySQL database connection established successfully.');
    await sequelize.sync();
    console.log('Employee model synchronized with employee_db.');
    app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
  } catch (error) {
    console.error('Unable to connect or synchronize database:', error.message);
    process.exit(1);
  }
}
startServer();
