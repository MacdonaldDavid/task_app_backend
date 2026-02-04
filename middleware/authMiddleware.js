const { StatusCodes } = require('http-status-codes')
const jwt = require('jsonwebtoken')

const authMiddleware = (req, res, next) => {
    const authHeaders = req.headers.authorization

    if (!authHeaders || !authHeaders.startsWith('Bearer ')) {
        res.status(StatusCodes.UNAUTHORIZED).json('You have to login to continue')
    }

    const token = authHeaders.split(' ')[1]

    try {
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET)
        req.user = { username: decodedToken.username, id: decodedToken.id }
    } catch (error) {
        res.status(StatusCodes.BAD_REQUEST).json({ msg: error })
    }
    next()
}

module.exports = authMiddleware