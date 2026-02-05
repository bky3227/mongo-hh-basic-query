import {client, db, collection} from "./app/db.js";

const result1 = await collection.updateMany(
    { customer_name: "Jack" },
    { $set: { isAdmin: false } }
);
console.log(result1);

const result2 = await collection.updateMany(
    {},
    {
        $set: {
            country: "Thailand"
        }
    }
)
console.log(result2);
const check = await collection.find({}).toArray();
console.log(check);

await client.close();