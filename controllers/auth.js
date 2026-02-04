const { StatusCodes } = require('http-status-codes')
const User = require('../models/auth')
const bcrypt = require('bcrypt')

// const login = async (req, res) => {
//     const { username, password } = req.body
//     if (!username || !password) {
//         res.status(400).json({ msg: 'Username and password cannot be blank' })
//     }
//     const id = new Date().getTime()
//     const token = jwt.sign({ username, id }, 'jwtsecret', { expiresIn: '30d' })
//     req.user = { username, id }
//     console.log(req.user)

//     res.status(200).json({ msg: token })
// }

// const dashboard = async (req, res) => {
//     const authHeader = req.headers.authorization

//     const token = authHeader.split(' ')[1]
//     const decoded = jwt.verify(token, 'jwtsecret')

//     req.user = { username: decoded.username, id: decoded.id }
//     const { username } = req.user;
//     const randomNumber = Math.random() * 100
//     res.status(200).json({ msg: `Hello ${username}, your lucky number is ${randomNumber}` })
// }

const register = async (req, res) => {
    const { email, username, password } = req.body

    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password, salt)
    const hashedUser = { email, username, password: hashedPassword }
    const user = await User.create({ ...hashedUser })

    const token = user.getJWT()
    res.status(StatusCodes.CREATED).json({ id: user._id, token }) //201 - created
}

const login = async (req, res) => {
    const { email, password } = req.body

    const user = await User.findOne({ email })
    if (!email || !password) {
        res.status(StatusCodes.UNAUTHORIZED).json({ msg: 'Please provide valid credentials' })
    }
    // compare password direct
    const isPasswordCorrect = await bcrypt.compare(password, user.password)

    // compare password as function
    // const isPasswordCorrect = user.comparePassword(password)

    if (!isPasswordCorrect) {
        res.status(StatusCodes.UNAUTHORIZED).json({ msg: 'Incorrect password' })
    }
    const token = user.getJWT()
    res.status(StatusCodes.ACCEPTED).json({ id: user._id, token })
}

module.exports = { login, register }