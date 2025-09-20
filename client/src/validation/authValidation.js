function Validation(value){
    //ประกาศ error เก็บค่าใส่ในอ็อบเจค เอาไว้ไปแสดงที่หน้า ui
    let  error = {}
    //กำหนดแพตเทิร์นของชื่อผู้ใช้กับรหัสผ่าน
    const usernamePatturn = /^[0-9A-Za-z_]{4,16}$/
    const passwordPatturn = /^(?=.*?[0-9])(?=.*?[A-Za-z]).{6,10}$/


    //validation username
    if(value.username === ''){
        error.username = 'Please enter your username'
    }
    //ตรวจสอบว่าถูกตามแพตเทิร์นไหม
    else if(!usernamePatturn.test(value.username)){
        error.username = 'Invalid username'
    }

    //validation password
    if(value.password === ''){
        error.password = 'Please enter your password'
    }
    //ตรวจสอบว่าถูกตามแพตเทิร์นไหม
    else if(!passwordPatturn.test(value.password)){
        error.password = 'Password must be 6-10 characters long, including numbers or letters.'
    }


    return error
}

export default Validation