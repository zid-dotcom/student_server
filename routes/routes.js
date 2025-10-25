const express=require('express')
// const productController=require('../controllers/productcontrollers')
const studentcontroller=require('../controllers/studentcontroller')
const router=express.Router()


router.post('/add',studentcontroller.addstudent)
router.get('/get',studentcontroller.getallstudents)
router.get('/get/:id',studentcontroller.getstudentbyID)
router.delete('/delete/:id',studentcontroller.deletestudentbyId)
router.put('/update/:id',studentcontroller.updatestudentsbyId)



module.exports=router   