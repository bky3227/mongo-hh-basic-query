import {MongoClient} from "mongodb";

const connectionString = "mongodb://127.0.0.1:27017";

const client = new MongoClient(connectionString, {useUnifiedTopology: true,});

await client.connect();
console.log("------- Connecting to MongoDB Successfully -------");

const db = client.db("practice-mongo");
console.log("------- Create database successfully -------");

const collection = db.collection("pizzaOrders");




export {client, db, collection};