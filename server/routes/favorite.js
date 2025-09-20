const express = require('express')
const { authCheck } = require('../middlewares/authCheck')
const { create, removeFav, list } = require('../controller/favorite')
const router = express.Router()

router.post('/fav', authCheck, create)
router.get('/fav', authCheck, list)

module.exports = router