const { validateToken } = require('../services/auth');

function checkForAuthenticationCookie(cookieName) {
    return (req, res, next) => {
        const token = req.cookies[cookieName];
        // console.log("🍪 Token from cookie:", token);

        if (!token) {
            req.user = null;
            return next(); // ✅ MUST return or it runs rest of code
        }

        try {
            const userPayload = validateToken(token);
            // console.log("✅ Token decoded:", userPayload);
            req.user = userPayload;
        } catch (err) {
            // console.log("❌ Token invalid:", err.message);
            req.user = null;
        }

        return next();
    };
}

module.exports = {
    checkForAuthenticationCookie
}