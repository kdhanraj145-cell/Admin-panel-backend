
import express from 'express'
import {studentdata,get_studentdata,Delete_stu,edit_stu} from '../Controllers/Studentcontroller.js'
import { upload } from '../Middleware/Uploadfile.js'
import {validate} from "../Middleware/Validate.js"
import {authmiddleware} from "../Middleware/authmiddleware.js"
const router=express.Router()
router.post(
  "/addstudent",
  authmiddleware,     
  upload.single("image"), 
  validate,                
  studentdata              
);
router.get("/get_studentdata",authmiddleware,get_studentdata)
router.delete("/stu_delete/:id",authmiddleware,Delete_stu)
router.put("/edit_stu/:id",edit_stu,authmiddleware)
export default router