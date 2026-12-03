import RegUser from "../model/RegUser.js"
import bcrypt from "bcryptjs"
import generateToken from "../utils/generateToken.js";
export const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Name, email and password are required"
            });
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const normalizedEmail = email.trim().toLowerCase();

        if (!emailPattern.test(normalizedEmail)) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email address"
            });
        }

        const existingUser = await RegUser.findOne({
            email: normalizedEmail
        });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "The email address is already registered"
            });
        }

        const hashpassword = await bcrypt.hash(password, 10);

        const newUser = await RegUser.create({
            name,
            email: normalizedEmail,
            password: hashpassword
        });

        res.status(201).json({
            message: "The user is created successfully",
            success: true,
            user: {
                _id: newUser._id,
                name: newUser.name,
                email: newUser.email
            }
        });

    } catch (error) {
        console.log(error);

        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "The email address is already registered"
            });
        }

        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        res.status(500).json({
            success: false,
            message: "The user cannot be created"
        });
    }
};




export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        console.log(email);


        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const user = await RegUser.findOne({
            email: email.trim().toLowerCase()
        });
        console.log(user);


        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );
        console.log(isMatch)
        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }
        const token = generateToken(user._id, "7d");
        console.log(token);
        const isProd = process.env.NODE_ENV === "production" || Boolean(process.env.VERCEL);
        res.cookie("token", token, {
            httpOnly: true,
            secure: isProd,
            sameSite: isProd ? "none" : "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        res.status(200).json({
            message: "Login successful",
            success: true,
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                phone: user.phone,
                education: user.education,
                skills: user.skills,
                experience: user.experience,
                resume: user.resume
            }
        });

    } catch (error) {
        res.status(500).json({
            message: "Login failed",
            success: false
        });
    }
};
export const Logout = (req, res) => {
    try {
        const isProd = process.env.NODE_ENV === "production" || Boolean(process.env.VERCEL);
        res.clearCookie("token", {
            httpOnly: true,
            secure: isProd,
            sameSite: isProd ? "none" : "lax",
        });

        return res.status(200).json({
            success: true,
            message: "Logout successful"
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};


export const updateProfile = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, phone, education, skills, experience, resume } = req.body;

        const user = await RegUser.findById(id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        user.name = name ?? user.name;
        user.phone = phone ?? user.phone;
        user.education = education ?? user.education;
        user.skills = skills ?? user.skills;
        user.experience = experience ?? user.experience;
        user.resume = resume ?? user.resume;

        await user.save();

        res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                education: user.education,
                skills: user.skills,
                experience: user.experience,
                resume: user.resume
            }
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            success: false,
            message: "Profile update failed"
        });
    }
};
