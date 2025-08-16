const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/dbconfig");

const Admin = sequelize.define("Admin", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  username: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  role: {
    type: DataTypes.ENUM("admin", "author", "superadmin"),
    allowNull: false,
    defaultValue: "admin",
  },
  createdAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
    allowNull: false,
  },
  updatedAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
    allowNull: false,
  },
});

/************ Sync the Admin model  ********/
async function syncAdminModel() {
  try {
    await Admin.sync();
  } catch (error) {
    console.error("Error syncing Admin model:", error);
  }
}

module.exports = { Admin, syncAdminModel };
