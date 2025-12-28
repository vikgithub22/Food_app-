const resturantModel = require("../models/resturantModel");

const createResturantController = async (req, res) => {
    try {
        // const resturantData = req.body;
        const {
            title,
            imageUrl,
            foods,
            time,
            pickup,
            delivery,
            isOpen,
            logoUrl,
            rating,
            ratingCount,
            code,
            coords,
        } = req.body;

        if (!title || !coords) {
            return res.status(400).send({
                success: false,
                message: "Please provide title and coords",
            });
        }
        const newResturant = new resturantModel({
            title,
            imageUrl,
            foods,
            time,
            pickup,
            delivery,
            isOpen,
            logoUrl,
            rating,
            ratingCount,
            code,
            coords,
        })

        await newResturant.save();

        res.status(201).send({
            success: true,
            message: "Resturant created successfully",
            resturant: newResturant,
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "Error in creating resturant",
            error,
        });
    }
};

// get All resturants controller
const getAllResturantsController = async (req, res) => {
    try {
        const resturants = await resturantModel.find({});
        if (!resturants) {
            return res.status(404).send({
                success: false,
                message: "No resturants found",
            });
        }
        res.status(200).send({
            success: true,
            message: "All resturants fetched successfully",
            totalCount: resturants.length,
            resturants,
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "Error in getting resturants",
            error,
        });
    }
}

const getResturantByIdController = async (req, res) => {
    try {
        const resturantId = req.params.id;
        if (!resturantId) {
            return res.status(400).send({
                success: false,
                message: "Please provide resturant Id",
            });
        }
        const resturant = await resturantModel.findById(resturantId);
        if (!resturant) {
            return res.status(404).send({
                success: false,
                message: "Resturant not found",
            });
        }
        res.status(200).send({
            success: true,
            message: "Resturant fetched successfully",
            resturant,
        });


    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "Error in getting resturant by Id",
            error,
        });
    }
}

const deleteResturantController = async (req, res) => {

    try {

        const resturantId = req.params.id;

        if (!resturantId) {
            return res.status(400).send({
                success: false,
                message: "Please provide resturant Id",
            });
        }
        const resturant = await resturantModel.findByIdAndDelete(resturantId);

        if (!resturant) {
            return res.status(404).send({
                success: false,
                message: "Resturant not found",
            });
        }
        res.status(200).send({
            success: true,
            message: "Resturant deleted successfully",
            resturant,
        });

        
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "Error in deleting resturant",
            error,
        });
    }
}

module.exports = { createResturantController, getAllResturantsController, getResturantByIdController ,deleteResturantController};
