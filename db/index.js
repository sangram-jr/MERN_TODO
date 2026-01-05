const mongoose=require('mongoose');
const dotenv=require('dotenv');
dotenv.config();
const mongoUrl=process.env.MONGO_URL;

//connection
mongoose.connect(mongoUrl);

const Schema=mongoose.Schema;
const ObjectId=mongoose.Types.ObjectId;

//Schema
const userSchema=new Schema({
    username:String,
    password:String,
    email:String
});

const todoSchema=new Schema({
    title:String,
    userId:ObjectId
});

//model
const userModel=mongoose.model('users',userSchema);
const todoModel=mongoose.model('todos',todoSchema);

module.exports={
    userModel,
    todoModel
};