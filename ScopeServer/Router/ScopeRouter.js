const express=require('express');
const Router=express.Router();
// const Connection=require('../Sql/Database')
const mongoose=require('mongoose');
const nodemailer=require('nodemailer');
const dotenv=require('dotenv');
dotenv.config();
const jwt=require('jsonwebtoken');
const bcrypt=require('bcryptjs');
const multer = require('multer');
const path = require('path');
const { error } = require('console');


let transporter=nodemailer.createTransport({
    host:'smtp.gmail.com',
    port:587,
    secure:false,
    auth:{
        user:'sefinraveendran505@gmail.com',
        pass:'uenw zbtb stle ujuj'
    }
})

const NewUSer=mongoose.Schema({
    FullName:String,
    DateOfBirth:String,
    Gender:String,
    Education:String,
    phone:Number,
    email:String,
    guardian:String,
    guardianOccupation:String,
    guardianPhone:String,
    Course:String,
    Mode:String,
    location:String,
    Timing:String,
    address:String,
    Country:String,
    states:String,
    city:String,
    pincode:String,
    isverified:{type:Boolean,default:false},
    otp:String,
    otpExpiry:Date,
    password:String,
    profile:String,
    EnrollCR:[],

})

const Course=mongoose.Schema({
    course_name:String,
    category_code:String,
})
const Category=mongoose.Schema({
    category_code:String,
    category_name:String,
})


const User=mongoose.model('User',NewUSer);
const CourseModel=mongoose.model('Course',Course);
const CategoryModel=mongoose.model('Category',Category);

const storage=multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,'./upload')
    },
    filename:(req,file,cb)=>{
        cb(null,file.fieldname+'-'+Date.now()+path.extname(file.originalname))
    }
})

const fileFilter=(req,file,cb)=>{
    const allowedType= /jpeg|jpg|png|gif/;
    const extname=allowedType.test(path.extname(file.originalname).toLowerCase());
    const mimetype=allowedType.test(file.mimetype)
    if (mimetype && extname) {
        return cb(null, true);
    } else {
        cb('Error: Images only!');
    }
}

const upload=multer({
    storage:storage,
    limits:{ fileSize: 2 * 1024 * 1024 },
    fileFilter:fileFilter
})

const AuthMiddleware = (req, res, next) => {
    const token = req.cookies.token; 

    if (!token) {
        return res.status(401).json({ message: 'Not logged in' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;  
        next();
    } catch (err) {
        return res.status(401).json({ message: 'Invalid or expired token' });
    }
};

Router.post('/addStudent',async(req,res)=>{
    const { FullName,DateOfBirth,Gender,Education,phone,email,guardian,guardianOccupation,guardianPhone,Course,Mode,location,Timing,address,Country,states,city, pincode} = req.body;
    console.log(req.body);
    //Checking for required fields
    if(!FullName || !DateOfBirth || !Gender || !Education || !phone || !email || !guardian || !guardianOccupation || !guardianPhone|| !Course || !Mode || !location || !Timing || !address || !Country || !states || !city  || !pincode){
        return res.status(400).json({message:"Please fill required fields"})
    }

    // checking email is valid format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailRegex.test(email)){
        return  res.status(400).json({message:"Invalid email format"});
    }

    // checking phone number is valid format
    // const phoneRegex = /^[0-9]{10}$/;
    // if(!phoneRegex.test(phone)){
    //     return res.status(400).json({message:"Invalid phone number"});
    // }

    try{
        const existUser = await User.findOne({ email });
        if (existUser) {
        return res.status(400).json({ message: "Email already registered" });
        }

            const newUser=new User(req.body);
        await newUser.save();
        
        let mailOptions={
            from:'sefinraveendran505@gmail.com',
            to:email,
            subject:'Scope India Registration Successful',
            text:`Dear ${FullName},\n\nThank you for registering with Scope India. We have received your application for the course: ${Course}.\n\nWe will review your application and get back to you shortly with further details.\n\nBest regards,\nScope India Team`
        }

        transporter.sendMail(mailOptions,(err,info)=>{
            if(err){
                console.error('Error sending email:',err);

            }else{
                console.log('Email sent:',info.response);
            }
        })

        return res.status(201).json({message:'User added successfully'})
    }catch(err){
        console.error(err);
        return res.status(500).json({message:'server error'})
        
    }
});


Router.get('/courses',async(req,res)=>{
    try{
        const courses=await CourseModel.find();  
        console.log(courses);

        if(!courses){
            res.status(404).json({message:'No Courses Found'})
        }

        return res.status(200).json(courses);
        
    }catch(err){
        console.error(err);
        return res.status(500).json({message:'server error'})
    }
})

Router.get('/category',async(req,res)=>{
    try{
        const category=await CategoryModel.find();
         
        console.log(category);

        if(!category){
           return res.status(404).json({message:'No Courses Found'})
        }

        return res.status(200).json(category);
        
    }catch(err){
        console.error(err);
        return res.status(500).json({message:'server error'})
    }
})

//Generate OTP
Router.post('/generateotp',async(req,res)=>{
    // console.log(req.body);
    // res.json(req.body);
    
    const {Femail}=req.body;
    const email=Femail;

    if(!email){
        return res.status(400).json({message:'Fields Are Empty'})
    }
    
    const findUser= await User.findOne({email});
    if(!findUser){
        return res.status(400).json({message:'Email Not Registered'})
    }

    if(findUser.isverified){
        return res.status(400).json({success:false,message:'Account already activated. Please login normally'})
    }

    //Random OTP Generate
    const otp=Math.floor(1000 + Math.random() * 9000).toString();
    console.log('Generated OTP:',otp);
    findUser.otp=otp;
    findUser.otpExpiry=Date.now()+5*60*1000

    await findUser.save();

    let mailOptions={
         from:'sefinraveendran505@gmail.com',
            to:email,
            subject:'Scope India Registration Successful',
            text:`Dear ${findUser.FullName},\n\nYour One-Time Password (OTP) for account verification is:\n\n<b> Your OTP : ${otp} </b>\n\n This code is valid for 5 minutes. Please do not share it with anyone. \n\nBest regards,\nScope India Team`
    }

    transporter.sendMail(mailOptions,(err,info)=>{
        if(err){
            console.error('Error sending email:',err);

        }else{
            console.log('Email sent:',info.response);
            return res.json({message:'OTP sent to your email'})
        }
    })
});

//verify OTP
Router.post('/verify-otp',async(req,res)=>{
    const {Femail,otp}=req.body;
    const email=Femail;
    console.log(req.body);
    

    if(!email){
        return res.status(401).json({success:false,message:'OTP is NOT Generated'})
    }
    const findUser=await User.findOne({email});
    if(!findUser){
        return res.status(401).json({success:false,message:'Email Not Registered'})
    }
    if(findUser.isverified){
        return res.status(400).json({success:false,message:'Account already activated. Please login normally'})
    }
    if(String(findUser.otp) !== String(otp)){
        return res.status(401).json({success:false,message:'Invalid OTP'})
    }
    if(Date.now()>findUser.otpExpiry){
        return res.status(401).json({success:false,message:'OTP Expired'})
    }
    return res.json({success:true,message:'OTP Verified Successfully!!!'})
})

//First Time Login
Router.post('/setPassword',async(req,res)=>{
    const {email,password,cpassword}=req.body;
    const findUser=await User.findOne({email});
    if(findUser.isverified){
        return res.status(400).json({success:false,message:'Account already activated. Please login normally'})
    }

    
    if(!email ||!password || !cpassword){
        return res.status(400).json({success:false,message:'All fields are required'})
    }
    if(password !== cpassword){
        return res.status(400).json({success:false,message:'Password and Confirm Password do not match'})
    }
    
    if(!findUser){
        return res.status(400).json({success:false,message:'Email Not Registered'})
    }

    

    const hashedPassword= await bcrypt.hash(password,10);

    await User.updateOne(
        {email},
        {$set:{password:hashedPassword,isverified:true,otp:null,otpExpiry:null}}
    );
    return res.json({success:true,message:'Password Updated Successfully!!!'})

})


//Login
Router.post('/login',async(req,res)=>{
    const {email,password,remember}=req.body;
    console.log(email,password,remember);

    if(!email || !password){
        return res.status(400).json({success:false,message:'The fields are required'})
    }

    // email & password check in the database
    const userFound=await User.findOne({email})
    if(!userFound){
        return res.status(400).json({success:false,message:'Invalid email or password'})
    }
     
    const isMatch=await bcrypt.compare(password,userFound.password)

    if(!isMatch){
        return res.status(400).json({success:false,message:'Invalid Password, Check Again'})
    }


    //Generating JWT Token
    const token=jwt.sign({id:userFound._id},process.env.JWT_SECRET,{expiresIn:remember?'7d':'1h'});

    //setting cookie
    res.cookie('token',token,{
        httpOnly:true,
        secure:false,
        maxAge:remember?7*24*60*60*1000:60*60*1000
    })

    return res.json({success:true,message:'Login successful',user:userFound})
})

Router.get('/me',AuthMiddleware,async(req,res)=>{
    const userId=req.user.id;
    try{
        const user= await User.findById(userId).select('-password')
        if(!user) return res.status(400).json({success:false,message:'User Not Logged'})

        return res.json(user)  
    }catch(err){
        console.error(err);
        
        
    }
})

//Student Data Updating Route
Router.put('/update',AuthMiddleware,async(req,res)=>{
    const userId=req.user.id;
    if(!userId) return res.status(400).json({success:false,message:'Unauthorized Access'})
    const { FullName,DateOfBirth,Gender,Education,guardian,guardianOccupation,guardianPhone,Course,Mode,location,Timing,address,Country,states,city, pincode} = req.body;
    console.log(req.body);
    //Checking for required fields
    if(!FullName || !DateOfBirth || !Gender || !Education  || !guardian || !guardianOccupation || !guardianPhone || !Mode || !location || !Timing || !address || !Country || !states || !city  || !pincode){
        return res.status(400).json({message:"Please fill required fields"})
    }

    try{
        const userFind=await User.findById(userId);
        if(!userFind){
            return res.status(400).json({success:false,message:'User Not Found'})
        }

        await User.updateOne({_id:userId},{$set:{
            FullName,
            DateOfBirth,
            Gender,
            Education,
            guardian,
            guardianOccupation,
            guardianPhone,
            Course,
            Mode,
            location,
            Timing,
            address,
            Country,
            states,
            city,
            pincode,
        }})

        const updatedUser=await User.findById(userId).select('-password')
        return res.status(200).json({success:true,message:'Success',userUpdate:updatedUser})
    }catch(err){
        console.error(err);
       return res.status(500).json({ success:false, message:'Server error' })   
    }
})



Router.post('/picture', AuthMiddleware, upload.single('profilePic'), async (req, res) => {
    try {
        // check if file exists
        if (!req.file) {
            return res.status(400).json({ success: false, message: 'No file uploaded' });
        }

        const useid = req.user.id;
        const filePath = req.file.path;

        const findUser = await User.findById(useid);
        if (!findUser) return res.status(400).json({ success: false, message: 'User Not Found' });

        findUser.profile = req.file.filename;
        await findUser.save();

       return res.status(200).json({ success: true, message: 'Profile picture updated successfully', file: findUser.profile });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ success: false, message: 'Server error' });
    }
});

Router.post('/pass',AuthMiddleware,async(req,res)=>{
    try{
        const userId=req.user.id;
        const {newPassword,oldPassword}=req.body;

        if(!userId){
            return res.status(400).json({success:false,message:'Unauthorized Accecc'})
        }
        const userFound=await User.findById(userId);
        if(!newPassword || !oldPassword){
            return res.status(400).json({success:false,message:'Required Fields are empty'})
        }
        const isMatch=await bcrypt.compare(oldPassword,userFound.password)
        if (!isMatch) {
            return res.status(400).json({success:false,message:'Old Password Mismatch'})
        }

        const newHasedPass=await bcrypt.hash(newPassword,10);
        if(!newHasedPass){
            return res.status(400).json({success:false,message:'Something Went Wrong'})
        }

        userFound.password=newHasedPass;
        userFound.save()

        return res.status(200).json({success:true,message:'Password updated Successfully'})


    }catch(err) {
        console.error(err);
        return res.status(500).json({ success: false, message: 'Server error' });
    }
})


Router.post('/EmOTP',AuthMiddleware,async(req,res)=>{
    const userId=req.user.id;
    const {newEmail,oldEmail}=req.body;
    
    if(!userId){
        return res.status(400).json({success:false,message:'Unauthorized Access'})
    }
    try{
        const userFound=await User.findById(userId);
        if(!userFound){
            return res.status(400).json({success:false,message:'User Not Found'})
        }

        if(oldEmail!==userFound.email){
            return res.status(400).json({success:false,message:'Old Email Mismatch'})
        }

        const EmailExist=await User.findOne({email:newEmail})
        if(EmailExist){
            return res.status(400).json({success:false,message:'This Email Already Exist!'})
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!emailRegex.test(newEmail)){
            return  res.status(400).json({message:"Invalid email format"});
        }

        const otp=Math.floor(1000 + Math.random() * 9000).toString();
        userFound.otp=otp;
        userFound.otpExpiry=Date.now()+5*60*1000;
        await userFound.save();

        let mailOptions={
         from:'sefinraveendran505@gmail.com',
            to:newEmail,
            subject:'OTP Verification for changing new EMAIL',
            text:`Dear ${userFound.FullName},\n\nYour OTP for Email Changing verification is:\n\n<b> Your OTP : ${otp} </b>\n\n This code is valid for 5 minutes. Please do not share it with anyone. \n\nBest regards,\nScope India Team`
    }

    transporter.sendMail(mailOptions,(err,info)=>{
        if(err){
            console.error('Error sending email:',err);

        }else{
            console.log('Email sent:',info.response);
            return res.json({message:'OTP sent to your email'})
        }
    })

    }catch(err){
        console.error(err);
        
    }

})

Router.post('/verifuEm',AuthMiddleware,async(req,res)=>{
    const userId=req.user.id
    const {newEmail,otp}=req.body
    if(!newEmail || !otp){
        return res.status(400).json({success:false,message:'Required fields are empty'})
    }
    if(!userId){
            return res.status(400).json({success:false,message:'Unauthorized Accecc'})
        }

    try{
        const userFound=await User.findById(userId)
        if(!userFound){
            return res.status(400).json({success:false,message:'User Not Found'})
        }

        if(Date.now()>userFound.otpExpiry){
            return res.status(400).json({success:false,message:'OTP Expired Try Again'})
        }

        if(otp===userFound.otp){
            userFound.email=newEmail;
            userFound.otp=undefined;
            userFound.otpExpiry=undefined;
            userFound.save()

            return res.status(200).json({success:true,message:'Email Changed Success Fully'})
        }else{
            return res.status(400).json({success:false,message:'OTP Mismatching'})
        }


    }catch(err){
        console.error(err);
        
    }

})

Router.post('/Enroll',AuthMiddleware,async(req,res)=>{
    try{
        const userID=req.user.id;
        const {EnCourse}=req.body
        if(!userID){
            return res.status(400).json({success:false,message:'Unauthorized Access'});
        }

        const userFound= await User.findById(userID);
        if(!userFound){
            return res.status(400).json({success:false,message:'User Not Found'});
        }

        if(!EnCourse){
            return res.status(400).json({success:false,message:'Please Select Course'});
        } 

        const alreadyEnroll=userFound.EnrollCR.some(
            cors=>cors.EnCorName===EnCourse
        )
        if(alreadyEnroll){
            return res.status(400).json({success:false,message:'You Already Enrolled this course'});
        }

        // userFound.EnrollCR=EnCourse
        // await userFound.save()

        
        userFound.EnrollCR.push({EnCorName:EnCourse})
        await userFound.save()

        let mailOptions={
         from:'sefinraveendran505@gmail.com',
            to:userFound.email,
            subject:'Course Enrollment Successful',
            text:`Dear ${userFound.FullName},\n\nWe’re happy to inform you that your enrollment for the ${EnCourse} course has been completed successfully.Our team will review your details and contact you shortly with further information regarding the course schedule, payment, and next steps.
            \n\nIf you have any questions in the meantime, feel free to reach out to us.
            \n\nThank you for choosing us. We look forward to supporting you in your learning journey.
            \n\n
            Best regards,
            SCOPE INDIA TEAM`
        }

        let mailOp={
         from:'sefinraveendran505@gmail.com',
            to:'sefinraveendran505@gmail.com',
            subject:'Course Enrollment Successful',
            html:`
                <p>Dear Team</p>
                <p>A student has successfully enrolled in a course through the website. Please find the enrollment and contact details below and proceed with the next steps.</p>
                <br/>
                <h4>Student Details</h4>
                <ul>
                    <li>Name:<b> ${userFound.FullName}</b></li>
                    <li>Email: <b>${userFound.email}</b></li>
                    <li>Phone Number: <b>${userFound.phone}</b></li>
                    <li>Selected Course: <b>${EnCourse}</b></li>
                    <li>Enrollment Date: <b>${Date.now().toLocaleString()}</b></li>
                </ul>

                <p>Kindly contact the student at the earliest to provide further details regarding course schedule, payment process, and onboarding.</p><br>

                <p>Thank you.</p>

                <p>Best regards,</p>
                <p>SCOPE INDIA</p>
            `
        }

        transporter.sendMail(mailOptions,(err,info)=>{
            if(err){
                console.error('Error sending email:',err);

            }else{
                console.log('Email sent:',info.response);
                return res.json({message:'OTP sent to your email'})
            }
        })
        transporter.sendMail(mailOp,(err,info)=>{
            if(err){
                console.error('Error sending email:',err);

            }else{
                console.log('Email sent:',info.response);
                return res.json({message:'OTP sent to your email'})
            }
        })

        return res.status(200).json({success:true,message:'Course Added',Course:userFound.EnrollCR})
    }catch(err){
        console.error(err);
        return res.status(400).json({success:true,message:'Server Error'})
    }


})







Router.get('/logout',(req,res)=>{
    res.clearCookie('token',{
        httpOnly:true,
        secure:false,
        sameSite:'lax'
    })

    res.status(200).json({message:'Logged Out Successfully!!'})
})

module.exports=Router