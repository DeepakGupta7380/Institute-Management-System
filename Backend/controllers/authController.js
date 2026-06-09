import Admin from "../models/Admin.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const registerAdmin = async (req, res) => {
  const { email, password } = req.body;

  const hashedPassword =
    await bcrypt.hash(password, 10);

  const admin = await Admin.create({
    email,
    password: hashedPassword
  });

  res.json(admin);
};

export const loginAdmin = async (req, res) => {
  const { email, password } = req.body;

  const admin = await Admin.findOne({ email });

  if (!admin) {
    return res.status(404).json({
      message: "Admin Not Found"
    });
  }

  const match = await bcrypt.compare(
    password,
    admin.password
  );

  if (!match) {
    return res.status(400).json({
      message: "Wrong Password"
    });
  }

  const token = jwt.sign(
    {
      id: admin._id
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d"
    }
  );

  res.json({
    token
  });
};