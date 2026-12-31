import jwt from "jsonwebtoken";
import {User} from "../Models/User.js";

// Middleware to protect routes
const protect = async (req, res, next) => {
    try {
        let token = req.headers.authorization;

        if (token && token.startsWith("Bearer ")) {
            token = token.split(" ")[1]; // Extract token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = await User.findById(decoded.id).select("-password");
            if (!req.user) {
            return res.status(401).json({
                message: "User no longer exists"
            });
        }
            next();
        } else {
            res.status(401).json({ message: "Not authorized, no token" });
        }
    } catch (error) {
        res.status(401).json({ message: "Token failed", error: error.message });
    }
};

export { protect} ;

//   import jwt from "jsonwebtoken";
// import { User } from "../Models/User.js";

// const protect = async (req, res, next) => {
//     try {
//         const authHeader = req.headers.authorization;

//         if (!authHeader?.startsWith("Bearer ")) {
//             return res.status(401).json({
//                 message: "Not authorized, no token"
//             });
//         }

//         const token = authHeader.split(" ")[1];

//         const decoded = jwt.verify(
//             token,
//             process.env.JWT_SECRET
//         );

//         const user = await User.findById(decoded.id)
//             .select("-password");

//         if (!user) {
//             return res.status(401).json({
//                 message: "User no longer exists"
//             });
//         }

//         req.user = user;

//         next();

//     } catch (error) {
//         return res.status(401).json({
//             message: "Invalid or expired token"
//         });
//     }
// };

// export { protect };