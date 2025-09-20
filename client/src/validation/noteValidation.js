function Validation(value) {
    let error = {}

    if(value.title === ''){
        error.title = 'Please enter your title'
    }else if(value.title.length < 3){
        error.title = 'Title must be at least 3 characters long'
    }

    return error

}

export default Validation