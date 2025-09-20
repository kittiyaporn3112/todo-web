const express = require('express')
const { authCheck } = require('../middlewares/authCheck')
const { create, update, remove } = require('../controller/task')
const router = express.Router()

router.post('/task/:id', authCheck, create)
router.put('/task/:id', authCheck, update)
router.delete('/task/:id', authCheck, remove)


module.exports = router
