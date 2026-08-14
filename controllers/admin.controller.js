import Bike from "../modals/bike.schema.js";

export const addBike = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      availableStock,
      mainPhoto,
      sidePhoto,
      extraPhoto1,
      extraPhoto2,
      extraPhoto3,
      extraPhoto4,
      extraPhoto5,
      extraPhoto6,
      userId,
    } = req.body;
    if (
      !userId ||
      !name ||
      !description ||
      !price ||
      !availableStock ||
      !mainPhoto ||
      !sidePhoto ||
      !extraPhoto1 ||
      !extraPhoto2 ||
      !extraPhoto3 ||
      !extraPhoto4 ||
      !extraPhoto5 ||
      !extraPhoto6
    ) {
      return res
        .status(404)
        .json({ success: false, error: "All fields are required." });
    }

    const isBikeExist = await Bike.findOne({ name });
    if (isBikeExist) {
      return res
        .status(404)
        .json({ success: false, error: "Bike already exist." });
    }

    const newBike = new Bike({
      name,
      description,
      price,
      availableStock,
      mainPhoto,
      sidePhoto,
      extraPhoto1,
      extraPhoto2,
      extraPhoto3,
      extraPhoto4,
      extraPhoto5,
      extraPhoto6,
      admin: userId,
    });
    await newBike.save();

    return res
      .status(201)
      .json({ success: true, message: "Bike successfully added." });
  } catch (error) {
    return res.status(500).json({ success: false, error });
  }
};

export  const editBike = (req,res)=> {
    try {
    } catch (error) {
        return res.status(500).json({success:false, error})
    }  
}

export  const deleteBike = (req,res)=> {
    try {
    } catch (error) {
        return res.status(500).json({success:false, error})
    }  
}  

export  const getOrders = (req,res)=> {
    try {
    } catch (error) {
        return res.status(500).json({success:false, error})
    }       
}