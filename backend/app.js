const express = require('express');
const cors = require('cors')
const errorHandler = require('./middlewares/errorMiddleware.js')

const routes = require('./routes/index.js')
const app = express();

app.use(express.json());
app.use(cors());

app.use("/api", routes); 

app.use(errorHandler);
app.get("/", (req,res)=>{
    res.json({
        success:true,
        message:"Campus2Industry backend running"
    });
})
module.exports = app;