const userModel = require('../models/userModel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');


const registerController = async (req, res) => {
    // Registration logic here
    try {
        const { username, email, password, phone, address,answer } = req.body;
        // Validate inputs
        if (!username || !email || !password || !phone || !answer) {
            return res.status(500).send({
                success: false,
                message: 'All fields are required'
            });
        }
        // Check if user already exists
        const existingUser = await userModel.findOne({ email });
        if (existingUser) {
            return res.status(500).send({
                success: false,
                message: 'User already registered , please login'
            });
        }

        var salt = bcrypt.genSaltSync(10);
        var hashedPassword = await bcrypt.hashSync(password, salt);

        // Create new user
        const user = await userModel.create({
            username,
            email,
            password : hashedPassword,
            phone,
            address,
            answer
        });
        res.status(201).send({
            success: true,
            message: 'User registered successfully',
            user,
        });

    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: 'Error in Registration',
            error,
        });

    }
    res.send('User registered successfully');
}


// LOGIN CONTROLLER
const loginController = async (req, res) => {
    try {
        const {email,password} = req.body;
        // validate
        if(!email || !password){
            return res.status(404).send({
                success:false,
                message:'Invalid email or password'
            });
        }
        // check user
        const user = await userModel.findOne({email});
        if(!user){
            return res.status(404).send({
                success:false,
                message:'Email is not registered'
            });
        }
        // check password
        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(404).send({
                success:false,
                message:'Invalid Password'
            });
        }
        // token
        const token = await jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
            expiresIn: "7d",
        });
        res.status(200).send({
            success:true,
            message:'Login successful',
            token,
            user,
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: 'Error in Login',
            error,
        })

    }
}

module.exports = { registerUser: registerController, loginController };