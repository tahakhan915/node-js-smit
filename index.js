// // const person = require('./second.js')


// // console.log('hello', person)


// //Importing libs...!

// import express from "express";
// import morgan from "morgan";
// import {config} from "dotenv";


// config({path: "./.env"})

// // Variables
// const port = process.env.PORT;
// const app = express();

// // Middlewares...!

// app.use(express.json())

// app.use(morgan('dev'))

// //server running...!

// app.listen(port, () => {
//     console.log(`Server is running on this ${port}`)
// })



//Importing libs..

import express from "express"
import morgan from "morgan"
import cors from "cors"
import {config} from "dotenv"
import users from "./src/utils/users.js"

config({path: "./.env"})


//variables

const port = process.env.PORT
const app = express()


//Middlewares..!
app.use(express.json())
app.use(morgan("dev"))
// app.use(cors())


//greeting route api...!
app.get('/api/greet', (req, res) => {
    return res.status(200).send({
        status: true,
        message: "Greetings...!"
    })
}) 

app.get('/api/users/fetch-all', (req, res) => {
    if(users.length == 0){
        return res.status(400).send({
            status: false,
            message: "No user found"

        })
    }
    return res.status(200).send({
        status: true,
        message: "Users list...",
        data: users
    })
}) 


app.post("/api/save/user", (req, res) => {
    const {userName} = req.body;
    console.log(`Body: ${userName}`)

    try{

        //400
        if(!userName){
            return res?.status(400).send({
                status: false,
                message: "User name is required!"
            })
        }


        //200
        const usersClone = [...users];
        users.push({
            id: new Date().getTime() + 100,
            name: userName
        });
        

        return res?.status(200).send({
            status: true,
            message: "Users saved successfully"
        })
    }
    catch(error){
        console.log(`Something went wrong while saving user: ${error}`);
    }
})


app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`)
})