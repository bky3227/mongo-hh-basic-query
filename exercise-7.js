import {client, db, collection} from "./app/db.js";

const result1 = await collection.deleteOne({
    customer_name:"Jack"
});
console.log(result1);

await client.close();