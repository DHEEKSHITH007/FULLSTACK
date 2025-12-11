
const  mongoose = require("mongoose");

// 1. connect to mongoDB
mongoose.connect("mongodb://localhost:27017/DHEEKSHITH")
 .then(() => console.log("MongoDB Connected!"))
 .catch(err => console.log(err));

 // 2. create Schema
 const StudentSchema = new mongoose.Schema({
    name: String,
    age: Number,
    course: String
 });

 // 3. create model
 const Student = mongoose.model("Student",StudentSchema);

 // 4. insert document
 async function createStudent() {
    const s = new Student({
        name: "DHEEKSHITH S",
        age: 20,
        course: "Java Full Stack"
    });
    
    const result = await s. save();
    console.log("Inserted:", result);
 }

 createStudent();