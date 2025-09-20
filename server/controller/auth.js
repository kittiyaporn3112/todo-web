const prisma = require('../config/prisma')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

exports.register = async(req, res) => {
    try {
        const { username, password } = req.body

        if(!username){
            return res.status(400).json({message: 'username is require'})
        }

        if(!password){
            return res.status(400).json({message: 'password is require'})
        }

        const user = await prisma.user.findFirst({
            where: { 
                username: username
            }
        })

        if(user){
                return res.status(400).json({message: 'username already exits'})
            }

        const hashPassword = await bcrypt.hash(password, 10)

        await prisma.user.create({
            data:{
                username: username,
                password: hashPassword,
            }
        })

        res.json({message: 'register successfully'})

    } catch (error) {
        console.log(error.message)
    }
}

exports.login = async(req, res) => {
    try {
        const { username, password } = req.body

        //step 1 check username
        const user = await prisma.user.findFirst({
            where: {
                username: username
            }
        })
        if(!user){
            return res.status(400).json({message: 'Username not found'})
        }

        //step 2 check password
        const isMatch = await bcrypt.compare(password, user.password)
        if(!isMatch){
            return res.status(400).json({message: 'Password is incorrect'})
        }

        //step 3 create payload
        const payload = {
            id: user.id,
            username: username
        }

        //step 4 generate toten jwt
        jwt.sign(payload,process.env.SECRET, {expiresIn: '1d'},
        (error, token) => {
            if(error){
                return res.status(500).json({message: 'server error'})
            }
//ถ้าไม่มีปัญหาจะได้ payload and token
            res.json({payload, token})
            // console.log(token)
        }
    )
    } catch (error) {
        console.log(error.message)
        res.status(500).json({message: 'server error'})
    }
}