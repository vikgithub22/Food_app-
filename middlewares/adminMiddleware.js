const userModel = require("../models/userModel");
module.exports = async (req, res, next) => {
    try {


        const user = await userModel.findById(req.userId);
        if(user.userType !== "admin"){
            return res.status(401).json({
                success: false,
                message: "unauthorized access"
            });
        }
        else{
            next();
        }


    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "unauthorized access",
            error
        });
    }
};
