import User from "../modals/user.schema.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            return res
                .status(404)
                .json({ success: false, error: "All fields are required." });
        }

        const isEmailExist = await User.find({ email: email });
        if (isEmailExist.length) {
            return res.status(404).json({
                success: false,
                error: "Email is taken, please use differnet email.",
            });
        }
        const encryptedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ name, email, password: encryptedPassword });
        await newUser.save();
        return res.status(200).json({ success: true, message: "User registered successfully" })

    } catch (error) {
        return res.status(500).json({ success: false, error })
    }
};
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(404)
        .json({ success: false, error: "All fields are required." });
    }

    const isUserExist = await User.findOne({ email });
    if (!isUserExist) {
      return res.status(404).json({
        success: false,
        error: "User not found, please check credentials.",
      });
    }

    const isPasswordCorret = await bcrypt.compare(
      password,
      isUserExist.password
    );

    if (!isPasswordCorret) {
      return res.status(404).json({
        success: false,
        error: "User not found, please check credentials.",
      });
    }

    const token = await jwt.sign(
      { userId: isUserExist._id },
      process.env.JWT_SECRET
    );

    return res.status(200).json({
      success: true,
      message: "Login succcessfull.",
      token: token, // store it in ls / cookie
      userData: {
        name: isUserExist.name,
        email: isUserExist.email,
        role: "user",
        id: isUserExist._id,
      }, // store it in context
    });
  } catch (error) {
    return res.status(500).json({ success: false, error });
  }
};
export const loginAdmin = (req, res) => {
    try {

    } catch (error) {
        return res.status(500).json({ success: false, error })
    }
};