const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing= require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wonderlust";
main()
.then(()=> {
    console.log("Connected to Db");
})
.catch((err)=> {
    console.log(err);
});

async function main() {
  await mongoose.connect(MONGO_URL);
}

const initDB = async ()=> {
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj) => ({ 
        ...obj, 
        owner: "6a575283ad2cd7592b72f51e",
    }));
    await Listing.insertMany(initData.data);
    console.log("Data was initilaize");
}

initDB();