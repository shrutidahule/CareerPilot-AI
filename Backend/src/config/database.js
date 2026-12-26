const mongoose = require("mongoose")

async function connectToDB() {
  try {
    await mongoose.connect(process.env.MONGO_URL)
    console.log("Connected to Database")
  }
  catch (error) {
    console.error("Error connecting to MongoDB:", error.message)
  }
}

module.exports = connectToDB




// const mongoose = require("mongoose");

// async function connectToDB() {
//   try {
//     await mongoose.connect(process.env.MONGO_URL);

//     console.log("Connected to Database");
//   } catch (error) {
//     console.error("Error connecting to MongoDB:", error.message);
//     throw error;
//   }
// }

// module.exports = connectToDB;
