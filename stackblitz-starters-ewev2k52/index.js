const mongoose = required("mongoose")
const studentSchema = new mongoose.schema({
  name:{
    type:String,
    required: true
  },
  Email:{
    type:String,
    unique:true,
    required:true,
    unique:true
  },
  Date:{
    type: Date,
    default: Date.now
  },
  courses:[
    {
      type: mongoose.schema.Type.ObjectId,
      ref: Course
    }
  ]

})
const courseSchema = new mongoose.schema({
  title:{
    type:String,
    required: true
  },
  description:{
    type:String
  },
  durationWeeks:{
    type: Number,
    required: true
  },
  instructor:{
    type: String,
    required: true
  }
})
const students = mongoose.model(students,studentSchema)