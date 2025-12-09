/*==================================================
/database/models/Campus.js

It defines the campus model for the database.
==================================================*/
const Sequelize = require('sequelize');  // Import Sequelize
const db = require('../db');  // Import Sequelize database instance called "db"

// Define the campus model
const Campus = db.define("campus", {
  name: {
    type: Sequelize.STRING,
    allowNull: false
  },

  address: {
    type: Sequelize.STRING,
    allowNull: false
  },

  description: {
    type: Sequelize.STRING,
  },

  imageUrl: {
    type: Sequelize.STRING,
    defaultValue: "https://media.istockphoto.com/id/1187802081/photo/new-york-city-skyline-with-central-park.webp?b=1&s=170667a&w=0&k=20&c=0RhKXsePfAC7qyWNZGiQu2jM45269kUhf6GtldLguq8=",
  },
});

// Export the campus model
module.exports = Campus;