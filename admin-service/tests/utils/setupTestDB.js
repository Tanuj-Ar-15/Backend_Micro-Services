const { sequelize } = require('../../src/config/database');
const config = require('../../src/config/config');

const setupTestDB = () => {
  beforeAll(async () => {
    // Connect to test database
    await sequelize.authenticate();
    
    // Sync all models (this will create tables)
    await sequelize.sync({ force: true });
  });

  beforeEach(async () => {
    // Clear all tables before each test
    await sequelize.truncate({ cascade: true });
  });

  afterAll(async () => {
    // Close database connection
    await sequelize.close();
  });
};

module.exports = setupTestDB;
