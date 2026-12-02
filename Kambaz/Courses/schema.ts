import mongoose from "mongoose";
const courseSchema = new mongoose.Schema({
  _id: String,
  name: String,
  number: String,
  term: String,
  credits: Number,
  description: String,
  image: String,
  startDate: Date,
  endDate: Date,
  department: String,
},
{ collection: "courses" });
export default courseSchema;