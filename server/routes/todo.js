const express = require('express')
const { authCheck } = require('../middlewares/authCheck')
const { create, list, update, remove, read } = require('../controller/todo')
const router = express.Router()


router.post('/todo', authCheck, create)
router.get('/todos', authCheck, list)
router.get('/todo/:id', authCheck, read)
router.put('/todo/:id', authCheck, update)
router.delete('/todo/:id', authCheck, remove)

module.exports = router