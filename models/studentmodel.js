const mongoose=require('mongoose')

const studentSchema=new mongoose.Schema({
    name:{
       type:String,
       required:true,
       unique:true
    },
    email:{
        type:String,
        required:true

    },
    cource:{
        type:String,
        required:true
    },
    batch:{
        type:String,
        required:true
    },
    grade:{
        type:String,
        required:true
    }



})

const Student=mongoose.model('Student',studentSchema)
module.exports=Student
 