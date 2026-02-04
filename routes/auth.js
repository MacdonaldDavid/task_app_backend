const express = require('express')
const router = express.Router()

const { login, register } = require('../controllers/auth')

router.route('/login').post(login)
// router.route('/dashboard').get(dashboard)
router.route('/register').post(register)

module.exports = router