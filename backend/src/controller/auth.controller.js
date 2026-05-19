import userModel from "../model/user.model.js";
import bcrypt from "bcryptjs";

/**
 * @name registerUserController
 * @description register new user
 */
const registerUserController = async (req, res) => {
  try {
    if (!req.body) {
      return res.status(400).json({
        message: "Field cannot be empty",
      });
    }

    const { username, email, password } = req.body;

    // field not be empty
    if (!username || !email || !password) {
      return res.status(400).json({
        message: "Please provide username, email and password",
      });
    }

    // is already email exists or not
    const isUserAleadyExists = await userModel.findOne({
      $or: [{ email }, { username }],
    });
    if (isUserAleadyExists) {
      return res.status(400).json({
        message: "User already exists with the provided email or username ",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await userModel.create({
      username,
      email,
      password: hashedPassword,
    });
    res.status(201).json({
      message: "User register successfully",
    });
  } catch (err) {
    console.error("Regsister error:", err.message);
    res.status(500).json({
      message: "Internal server error",
    });
  }
};

export default { registerUserController };
