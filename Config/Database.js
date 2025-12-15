import mongoose from "mongoose";

const connectDatabase = async() => {
  try {
    const result = await mongoose.connect(`${process.env.MONGOOSE_URL}`)
    if(result) {
      console.log("Database Connection success")
    }else {
      console.log("database not connected here")
    }

    
  }catch(err) {
    console.log("something went wrong ", err)
    exit(1);

  }

}

export default connectDatabase;