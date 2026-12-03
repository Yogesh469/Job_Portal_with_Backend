import jwt from "jsonwebtoken";

const generateToken = (userId, exp = "7d") => {
    return jwt.sign(
        { userId },
        process.env.jwtSecret,
        { expiresIn: exp }
    );
};

export default generateToken;