const app = require('./app.js')
const dotenv = require('dotenv')

const connectDB = require('./config/db.js')
dotenv.config();

const PORT = process.env.PORT || 3000;

const startServer = async ()=>{
    try{
            await connectDB();           
            app.listen(PORT, ()=>{
                console.log(`Server is listening on port ${PORT}`)
            })
    }
    catch(error){
        console.log("Failed to  start server :",
            error.message
        );
        process.exit(1);
    }
}

startServer();