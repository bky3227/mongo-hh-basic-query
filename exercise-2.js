import {client, db, collection} from "./app/db.js";

const result1 = await collection.findOne(
    {customer_name: "Zoe"},
    {projection: {customer_name:1, total_price:1}}
)
console.log(result1);

await client.close();