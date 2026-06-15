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



// //Importing libs..

// import express from "express"
// import morgan from "morgan"
// import cors from "cors"
// import {config} from "dotenv"
// // import users from "./src/utils/users.js"

// config({path: "./.env"})


// //variables

// const port = process.env.PORT
// const app = express()
// let users = []



// //Middlewares..!
// app.use(express.json())
// app.use(morgan("dev"))
// // app.use(cors())


// //greeting route api...!
// app.get('/api/greet', (req, res) => {
//     return res.status(200).send({
//         status: true,
//         message: "Greetings...!"
//     })
// }) 

// app.get('/api/users/fetch-all', (req, res) => {
//     if(users.length == 0){
//         return res.status(400).send({
//             status: false,
//             message: "No user found"

//         })
//     }
//     return res.status(200).send({
//         status: true,
//         message: "Users list...",
//         data: users
//     })
// }) 


// app.post("/api/save/user", (req, res) => {
//     const {userName} = req.body;
//     console.log(`Body: ${userName}`)

//     try{

//         //400
//         if(!userName){
//             return res?.status(400).send({
//                 status: false,
//                 message: "User name is required!"
//             })
//         }


//         //200
//         const usersClone = [...users];
//         usersClone.push({
//             id: new Date().getTime() + 100,
//             name: userName
//         });
//         users = usersClone;

//         return res?.status(200).send({
//             status: true,
//             message: "Users saved successfully"
//         })
//     }
//     catch(error){
//         console.log(`Something went wrong while saving user: ${error}`);
//     }
// })


// app.listen(port, () => {
//     console.log(`Server is running on http://localhost:${port}`)
// })




//importing libraries

import express from "express"
import morgan from "morgan"
import {config} from "dotenv"
import cors from "cors"
import mongoose from "mongoose"


config({path: './.env'})

// variables
const port = process.env.PORT
const app = express()

let users = []

//Middlewares...!

app.use(express.json())
app.use(morgan('dev'))
app.use(cors())


//connecting moongodb ....!

// async function mongoDbConnection(){
//     let res = await mongoose.connect(
//         process.env.MONGO_DB_URL,
//         {
//             dbName: "b17_db"    
//         }   

//     )
//     return res
    

// }

// mongoDbConnection().then((response) => {
//     console.log(`Connection established successfully...`)
// }).catch(error => {
//     console.log(`Something went wrong while connecting Database ${error}`)
// })


// let prom = new Promise((resolve, reject) => {
//     mongoose.connect(
//         process.env.MONGO_DB_URL,
//         {
//             dbName: "b17_db"
//         }

//     )
//     .then(() => {
//         resolve("Connection established successfully...")
//     })
//     .catch((err) => {
//         reject(err)
//     })
// })

// prom.then((msg) => {
//     console.log(msg)
// })
// .catch((err) => {
//     console.log(`Something went wrong... ${err}`)

// })



// console.log(typeof(mongoose.connect(
//     process.env.MONGO_DB_URL,
//     {
//         dbName: "b17_db"    }

// )))
// .then((res) => {
//     console.log("Conection successfully...!")
// }).catch((err) => {
//     console.log("Something went wrong...!", err)
// })




//fetch users api route...!

app.get('/api/users/fetch-all', (req, res) => {
    if(users.length == 0){
        return res.status(404).send({
            status: true,
            message: "No user found"
        })
    }

    return res.status(200).send({
        status: true,
        message: "Users list...",
        data: users
    })


})

//save users api route...!

app.post('/api/save/user', (req, res) => {

    const {userName} = req.body
    const user = {
        id: new Date().getTime() + 100,
        userName: userName
    }


    const usersClone = [...users]
    usersClone.push(user)

    users = usersClone

    return res.status(200).send({
        status: true,
        message: "User saved successfully..."
    })

})


//api to delete user... !

app.delete('/api/user/:userId', (req, res) => {
    console.log(`Params: ${req.params.userId}`)

    try{
        const uid = req.params.userId;
        const usersClone = [...users]

        const targetIndex = usersClone.findIndex((item) => {
            return item.id == uid
        })

        if(targetIndex == -1){
            return res.status(400).send({
                status: false,
                message: "User not found..."

            })
        }

        usersClone.splice(targetIndex, 1)
        users = usersClone

        return res.status(200).send({
            status: true,
            message: "User deleted successfully..."
        })

    }
    catch(error){
        console.log(`Error: ${error}`)
        return res.status(500).send({
            status: false,
            message: "Internal server error"
        })
    }
})

// app.put('/api/user/update', (req, res) => {
    

//     try{
//         const {userId, updatedUserName} = req.body
        
//         const usersClone = [...users]

//         const targetIndex = usersClone.findIndex((item) => {
//             return item.id == userId
//         })


//         //400
//         if(!userId || !updatedUserName){
//             return res.status(400).send({
//                 status: false,
//                 message: "All properties are required!"
//             })
//         }



//         //404
//         if(targetIndex == -1){
//             return res.status(404).send({
//                 status: false,
//                 message: "User not found..."

//             })
//         }

//         const updatedUser = {
//             id: userId,
//             userName: updatedUserName
             
//         } 

//         usersClone.splice(targetIndex, 1, updatedUser)
//         users = usersClone

//         return res.status(200).send({
//             status: true,
//             message: "User updated successfully..."
//         })

//     }
//     catch(error){
//         console.log(`Error: ${error}`)
//         return res.status(500).send({
//             status: false,
//             message: "Internal server error"
//         })
//     }
// })

app.put('/api/user/update', (req, res) => {

    try{
        const {userId, userName} = req.body

        

        //400
        if(!userId || !userName){
            return res.status(400).send({
                status: true,
                message: "All properties required..."
            })
        }

        //404
        if(users.length < 1){
            return res.status(404).send({
                status: true,
                message: "Users not found..."
            })
        }

        const usersClone = [...users]

        const targetIndex = usersClone.findIndex((item) => {
            if(item.id == userId){
                return true
            }
        })

        const updatedUser = {
            id: userId,
            userName: userName
        }

        usersClone.splice(targetIndex, 1, updatedUser)

        users = usersClone
        

        return res.status(200).send(

            {
                status: true,
                message: "User updated successfully..."
            }
            )


        }
    
    catch(error){
        console.log(`Internal server error...`)
        return res.status(500).send({
            status: false,
            message: "Internal server Error"
        })
    }

})



app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`)
})






