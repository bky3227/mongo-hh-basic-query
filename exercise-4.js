import {client, db, collection} from "./app/db.js";

const result1 = await collection.find({
    quantity: {$lt: 5},
    credit_card_type: "mastercard"
}).toArray();
console.log(result1);
 


await client.close();