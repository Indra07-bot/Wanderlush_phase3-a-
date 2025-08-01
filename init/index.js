const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

main()
  .then(() => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");
}

const initDB = async () => {
  await Listing.deleteMany({}); //it will delete pre installed data
  initData.data =initData.data.map((obj)=>({
    ...obj, owner:"6886651525393d8bcc348a4f"
  }));
  await Listing.insertMany(initData.data);
  console.log("data was initialized");
};

initDB();
