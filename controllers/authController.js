
const User=require("../models/userModel")

const bcrypt = require("bcryptjs")

const jwt = require("jsonwebtoken");

const registerUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10); // Salt round: 10
    const user = new User({
      name,
      email,
      password: hashedPassword,
      role
    });
    const savedUser = await user.save();
    res.status(201).json(savedUser);
  } catch (error) {
    res.status(500).json({ message: "Error registering user" });
  }
};

const loginUser=async(req,res)=>{
    try{
         const {password,email}=req.body;
         const user=await User.findOne({email})

         if (!user){
            return res.status(400).send("Invalid credentials");
         }
         const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(400).send("Invalid credentials");
         }

         jwtToken=await jwt.sign({id:user._id,role:user.role},process.env.JWT_SECRET,
    { expiresIn: "1h" })

         res.json({jwtToken})

    }

    catch(err){
        res.status(400).json({ message: err.message });
    }
}


module.exports={registerUser,loginUser}


