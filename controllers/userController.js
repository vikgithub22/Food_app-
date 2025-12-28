const userModel = require("../models/userModel");
const bcrypt = require('bcryptjs');

// GET USER INFOR
const getUserController = async (req, res) => {
  try {
    const user = await userModel.findById({_id:req.userId})
    if(!user){
        return res.status(404).send({
            success: false,
            message: 'User not found'
        });
    }
    //  hide password this is to hide password when fetching user data
    user.password = undefined;
    res.status(200).send({
        success: true,
        message: 'User data fetched successfully',
        user,
    });
    
  } catch (error) {
     console.log(error);
     res.status(500).send({
        success: false,
        message: 'Error in fetching user data',
        error,
     });
  }
   
    
}

// Update User Controller
const updateUserController = async (req, res) => {
    try {

        // find user
        const user = await userModel.findById({_id:req.userId});
        if(!user){
            return res.status(404).send({
                success: false,
                message: 'User not found'
            });
        }
        const {username, address, phone} = req.body;

        // update user details
        if(username) user.username = username;
        if(address) user.address = address;
        if(phone) user.phone = phone;
        await user.save();

        res.status(200).send({
            success: true,
            message: 'User updated successfully',
            user,
        });
        
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: 'Error in updating user',
            error,
        });
    }

}

// RESET PASSWORD CONTROLLER
const resetPasswordController = async (req, res) => {
    // reset password logic here
    try {
        const {email, answer, newPassword} = req.body;
        // validate
        if(!email || !answer || !newPassword){
            return res.status(500).send({
                success:false,
                message:'All fields are required'
            });
        }
        const user = await userModel.findOne({email, answer});
        // validation
        if(!user){
            return res.status(404).send({
                success:false,
                message:'Wrong email or answer'
            });
        }
        var salt = bcrypt.genSaltSync(10);
        var hashedPassword = await bcrypt.hashSync(newPassword, salt);
        user.password = hashedPassword;
        await user.save();
        res.status(200).send({
            success:true,
            message:'Password reset successfully',
            user,
        });

    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: 'Error in resetting password', 
            error,
        });
        
    }
}


// UPDATE PASSWORD CONTROLLER
const updatePasswordController = async (req, res) => {
    try {
        // get user
        const user = await userModel.findById({_id:req.userId});
        if(!user){
            return res.status(404).send({
                success: false,
                message: 'User not found'
            });
        }
        const {oldPassword, newPassword} = req.body;
        // validate
        if(!oldPassword || !newPassword){
            return res.status(400).send({
                success:false,
                message:'Old password and new password are required'
            });
        }
        const isMatch = await bcrypt.compare(oldPassword, user.password);
        if(!isMatch){
            return res.status(400).send({
                success:false,
                message:'Old password is incorrect'
            });
        }
        var salt = bcrypt.genSaltSync(10);
        var hashedPassword = await bcrypt.hashSync(newPassword, salt);
        user.password = hashedPassword;
        await user.save();
        res.status(200).send({
            success:true,
            message:'Password updated successfully',
            user,
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: 'Error in updating password', 
            error,
        });
        
    }
}

// Delete User Controller
const deleteUserController = async (req, res) => {
    // delete user logic here
    try {
        const id = req.params.id;
        const user = await userModel.findByIdAndDelete(id);
        if(!user){
            return res.status(404).send({
                success: false,
                message: 'User not found'
            });
        }
        res.status(200).send({
            success: true,
            message: 'User deleted successfully',
            user,
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: 'Error in deleting user', 
            error,
        });
    }
}


module.exports = { getUserController, updateUserController, resetPasswordController,updatePasswordController,deleteUserController};