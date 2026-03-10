const jwt = require("jsonwebtoken");
const User = require("../models/userModel");
const ErrorHandler = require("../utils/errorHandler");
const asyncErrorHandler = require("./asyncErrorHandler");


// ==================================
// CHECK USER LOGIN
// ==================================

exports.isAuthenticatedUser = asyncErrorHandler(async (req, res, next) => {

    let token;

    // 1️⃣ Get token from cookies
    if (req.cookies && req.cookies.token) {
        token = req.cookies.token;
    }

    // 2️⃣ Get token from Authorization Header
    else if (
        req.headers.authorization &&
        req.headers.authorization.startsWith("Bearer")
    ) {
        token = req.headers.authorization.split(" ")[1];
    }

    // 3️⃣ If token not found
    if (!token) {
        return next(
            new ErrorHandler("Login first to access this resource", 401)
        );
    }

    // 4️⃣ Verify token
    const decodedData = jwt.verify(token, process.env.JWT_SECRET);

    // 5️⃣ Get user from DB
    req.user = await User.findById(decodedData.id);

    next();
});



// ==================================
// ROLE AUTHORIZATION (ADMIN ETC)
// ==================================

exports.authorizeRoles = (...roles) => {

    return (req, res, next) => {

        if (!req.user) {
            return next(
                new ErrorHandler("User not authenticated", 401)
            );
        }

        if (!roles.includes(req.user.role)) {
            return next(
                new ErrorHandler(
                    `Role (${req.user.role}) is not allowed to access this resource`,
                    403
                )
            );
        }

        next();
    };

};