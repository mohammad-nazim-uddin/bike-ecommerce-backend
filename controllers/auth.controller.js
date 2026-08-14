import User from "../modals/user.schema.js";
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
        const newUser = new User({ name, email, password });
        await newUser.save();
        return res.status(200).json({ success: true, message: "User registered successfully" })

    } catch (error) {
        return res.status(500).json({ success: false, error })
    }
};
export const login = async (req, res) => {
    try {

    } catch (error) {
        return res.status(500).json({ success: false, error })
    }
};
export const loginAdmin = (req, res) => {
    try {

    } catch (error) {
        return res.status(500).json({ success: false, error })
    }
};