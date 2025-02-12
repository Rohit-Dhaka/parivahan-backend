const Vehicledetails = require("../../model/formstore.js");

async function VehicleDetails(req, res) {
  try {
    const { registration, ownerdetails, home, plate } = req.body;

    if (!registration || !ownerdetails || !home || !plate) {
      return res.status(403).json({ message: "Provide all fields" });
    }

    const vehicledetails = new Vehicledetails({
      registration,
      ownerdetails,
      home,
      plate,
    });

    await vehicledetails.save();
    res.json(vehicledetails);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Internal server error" });
  }
}

// GET route to fetch all vehicle details
async function Getpersonal(req, res) {
  try {
    const details = await Vehicledetails.find();
    res.json(details);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Internal server error" });
  }
}


//  async function getoneuser(req, res) {
//   try {
//     const id = req.params.id;
//     const oneUser = await VehicleDetails.findById(id); // ✅ Corrected method name

//     if (!oneUser) {
//       return res.status(400).json({ msg: "User not found" });
//     }

//     return res.status(200).json({ msg: "User found successfully", data: oneUser }); // ✅ Send user data
//   } catch (error) {
//     console.error("Error fetching user:", error);
//     return res.status(500).json({ msg: "Internal server error" });
//   }
// }


module.exports = { VehicleDetails, Getpersonal  };
