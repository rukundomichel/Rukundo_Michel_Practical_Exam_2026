export const protect = (req, res, next) => {
    if (req.session.User) {
        next()
    } else {
        res.status(401).json({
            success: false,
            message: "you dont have access"
        })
    }
}