import {client, db, collection} from "./app/db.js";

const result1 = await collection.findOne({
    customer_name: "Cherlyn",
})

console.log(result1);

const result2 = await collection.find({
    credit_card_type: "mastercard",
}).toArray();
console.log(result2);

const result3 = await collection.find({
    size:"medium",
}).toArray();
console.log(result3);

await client.close();
