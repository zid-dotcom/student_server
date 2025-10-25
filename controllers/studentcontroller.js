const  studentModel=require('../models/studentmodel')







exports.addstudent=async(req,res)=>{
    try{
        const {name,email,cource,batch,grade}=req.body
        const newstudents= new studentModel({name,email,cource,batch,grade})
        await newstudents.save()
        res.status(201).json(newstudents)


    }
    catch(err){
        console.log(err);
        res.status(401).json(err)
        
    }
}

exports.getallstudents=async(req,res)=>{
    try{
        const allstudents=await studentModel.find()
        res.status(200).json(allstudents)

    }
    catch(err){
        console.log(err);
        res.status(401).json(err)
        
    }
}

exports.getstudentbyID=async(req,res)=>{
    try{
        const{id}=req.params
        const studentbyID=await studentModel.findById(id)
        res.status(200).json(studentbyID)

    }
    catch(err){
        console.log(err);
        res.status(401).json(err)
        
    }
} 


exports.deletestudentbyId=async(req,res)=>{
    try{
        const {id}=req.params
        const deletestudents=await studentModel.findByIdAndDelete(id)
        res.status(200).json(deletestudents)

    }
    catch(err){
        console.log(err);
        res.status(401).json(err)
        
    }
}


exports.updatestudentsbyId=async(req,res)=>{
    try{
        const{id}=req.params
        const {name,email,cource,batch,grade}=req.body
        const updatestudents=await studentModel.findByIdAndUpdate(id,{name,email,cource,batch,grade})
        res.status(200).json(updatestudents)

    }
    catch(err){
         console.log(err);
        res.status(401).json(err)

    }
    
} 