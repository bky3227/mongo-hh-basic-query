import {client, db, collection} from "./app/db.js";

const result1 = await collection.find({
    $and:[
        {total_price:{$gte:1}},
        {total_price:{$lte:10000}},
    ]
}).sort({ total_price: -1 }).toArray();
console.log(result1);

const result2 = await collection.find({
    $or:[
        {created_at:{$gte:new Date("2021-01-01")}},
        {created_at:{$lte:new Date("2021-12-31")}},
    ]
}).sort({ created_at: 1 }).toArray();
console.log(result2);



await client.close();