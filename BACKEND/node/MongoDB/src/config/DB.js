const { default: mongoose } = require("mongoose");
const DBconnect = async() => {
  try {
    await mongoose.connect(
      "",
    );
    console.log("DB connected");
  } catch (err) {
    console.log("DB ERROR : ",err);
  }
};
module.exports=DBconnect