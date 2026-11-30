const { getUser } = require("../service/auth");

function restrictToLoggedinUserOnly(req, res, next) {
    const userId = req.headers["Authorization"];

    if (!userId) {
        return res.redirect("/login");
    }

    const token = userId.split("Bearer ")[1];
    const user = getUser(token);

    if (!user) {
        return res.redirect("/login");
    }
    req.user = user;
    return next();
}

async function checkAuth(req, res, next){
    const userId = req.headers["authorization"];
    const token = userId.split("Bearer ")[1];

    const user = getUser(token);

    req.user = user;
    return next();
}

module.exports = {
    restrictToLoggedinUserOnly,
    checkAuth,
};