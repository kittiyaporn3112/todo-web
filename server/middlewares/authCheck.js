const jwt = require('jsonwebtoken')
const prisma = require('../config/prisma')

exports.authCheck = async(req, res, next) => {
    try {
        const headerToken = req.headers.authorization
        if(!headerToken){
            return res.status(401).json({message: 'No token, Authorization'})
        }

        //ตัดเอาตำแหน่ง token หลัง split =>["Bearer", "abc123xyz"]
        const token = headerToken.split(" ")[1]

        //ถอดรหัส
        const decode = jwt.verify(token, process.env.SECRET)

        req.user = decode

        const user = await prisma.user.findFirst({
            where: {
                username: req.user.username
            }
        })

        next()
    } catch (error) {
        console.log(error.message)
        res.status(500).json({message: 'Token invalid'})
    }
}