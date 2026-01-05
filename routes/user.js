const jwt=require("jsonwebtoken");
const dotenv=require('dotenv');
dotenv.config();
const {Router}=require('express');
const { userModel, todoModel } = require('../db/index');
const { userAuthMiddleware } = require("../middleware/user");
const  userRouter=Router();



const jwtSecret=process.env.JWT_SECRET;
//console.log(jwtSecret);


//signup endpoint
userRouter.post('/signup',async (req,res)=>{
    const username=req.body.username;
    const password=req.body.password;
    const email=req.body.email;
    try {
        await userModel.create({
            username:username,
            password:password,
            email:email
        });
        res.status(200).json({msg:"signed up succussfull"})
        
    } catch (error) {
        res.status(500).json({ message: 'Error creating in signup', error });
    }
    
})





//signin endpoint
userRouter.post('/signin',async (req,res)=>{
    const password=req.body.password;
    const email=req.body.email;
    try{
        const response=await userModel.findOne({
            password:password,
            email:email
        });
        if(response){
            const token=jwt.sign({
                userId:response._id //token created based on userId
            },jwtSecret);

            res.json({token:token});
        }else{
            res.status(403).json({msg:"wrong credentials"});
        }
    }catch(error){
        res.status(500).json({message:"Error creating in signin",error})
    }
    
});







//create TODO 
userRouter.post('/todo',userAuthMiddleware,async(req,res)=>{
    
    const title=req.body.title;
    const userId=req.userId;//get from userAuthMiddleware(it means we need to send token into headers when we create todo--> so that we can easily fetch the userId from the token -->fetch token logic is written in the userAuthMiddlewaare)
    try {
        const foundUser=await userModel.findOne({
            _id:userId
        });
        if(foundUser){
            const response=await todoModel.create({
                title:title,
                userId:userId
            });
            res.json({
                msg:"todo create successfully",
                userId:response.userId
            });
        }else{
            res.status(403).json({msg:"user not found from /todo post endpoint"});
        }
    } catch (error) {
        res.status(500).json({message:"Error creating in post todo",error})
    }
    
})





//Get the specific todo that authenticate user create

userRouter.get('/todos', userAuthMiddleware, async(req,res)=>{

    const userId=req.userId;//get from userAuthMiddleware(it means we need to send token into headers when we create todo--> so that we can easily fetch the userId from the token -->fetch token logic is written in the userAuthMiddlewaare)
    
    try {
        const foundUser=await userModel.findOne({
            _id:userId
        });
        if(foundUser){ //if specific user found, then give the all todo that he created
            const response=await todoModel.find({
                //find the todo where userId is equal to foundUser(specific user) ka _id
                userId:foundUser._id
            });
            res.json(response);
        }else{
            res.status(403).json({msg:"user not found from /todos Get endpoint"});
        }
    } catch (error) {
        res.status(500).json({message:"Error creating in get todos",error})
    }
    
});




//update the specific todo
userRouter.put('/todo/:todoId',userAuthMiddleware,async(req,res)=>{
    
    const userId=req.userId;//get from userAuthMiddleware(it means we need to send token into headers when we create todo--> so that we can easily fetch the userId from the token -->fetch token logic is written in the userAuthMiddlewaare)
    const todoId=req.params.todoId;//get from route
    const newTitle=req.body.title;//get from body

    try {
        const foundUser=await userModel.findOne({
            _id:userId
        });

        if(foundUser){
            const filter={_id:todoId}; //if _id in todomodel is the same that i give in the route, then update
            const update={title:newTitle};
            const response=await todoModel.findOneAndUpdate(filter,update,{
                new:true
            });
            res.json(response);
    
        }else{
            res.status(403).json({msg:"user not found from /todos/:id put endpoint"});
        }
    } catch (error) {
        res.status(500).json({message:"Error creating in put todo",error})
    }
    
});



//delete specific todo
userRouter.delete('/todo/:todoId',userAuthMiddleware,async(req,res)=>{
    
    const userId=req.userId;//get from userAuthMiddleware(it means we need to send token into headers when we create todo--> so that we can easily fetch the userId from the token -->fetch token logic is written in the userAuthMiddlewaare)
    const todoId=req.params.todoId;//get from route
  

    try {
        const foundUser=await userModel.findOne({
            _id:userId
        });

        if(foundUser){

            await todoModel.findOneAndDelete({_id:todoId});
            res.json({msg:"todo deleted successfully"});
    
        }else{
            res.status(403).json({msg:"user not found from /todos/:id delete endpoint"});
        }
    } catch (error) {
        res.status(500).json({message:"Error creating in delete todo",error})
    }
    
});



module.exports={
    userRouter
}