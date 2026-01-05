const express=require('express');
//const dotenv=require("dotenv");
const { userRouter } = require('./routes/user');
//dotenv.config();

const app=express();
//act as a body-parser
app.use(express.json());

app.use('/v1',userRouter);

//app.get('/',(req,res)=>{
 //   res.send('hello world');
//});


const port=process.env.PORT;
app.listen(port,()=>{
    console.log(`listening on port ${port}`);
    
});