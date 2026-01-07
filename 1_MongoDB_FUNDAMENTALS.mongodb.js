// 1️⃣ What is MongoDB?
// Definition

// MongoDB is a NoSQL, document-based database that stores data in JSON-like documents.

// Why MongoDB?

// ✔ Flexible schema
// ✔ High performance
// ✔ Easy to scale
// ✔ Perfect for JavaScript (Node.js)

//MongoDB internally stores data as BSON (Binary JSON).

const MY_DATABASE = 'MY_DATABASE'
const users = 'users'

use(MY_DATABASE)
db.createCollection(users)


//Basic CRUD Operations (VERY IMPORTANT)
/////////////////////////////////////////
//➕ CREATE (Insert)
db.users.insertOne({
    name:'Pratik',
    age:20,
    role:'Web Developer'
})

db.users.insertMany([
    {name:'Pravin',age:23,role:'Mobile Developer'},
    {name:'Rohit',age:24,role:'UI/UX Designer'},
])
/////////////////////////////////////////


/////////////////////////////////////////
// 📖 READ (Find)
//Find All
db.users.find()

//Find with Condition
db.users.find({age:22})

//Find One
db.users.findOne({name:"Pratik"})
////////////////////////////////////////


/////////////////////////////////////////
db.users.updateOne(
    {name:'Swapnil'},
    {$set:{age:25}}
)

db.users.updateOne(
    {name:'Pratik'},
    {$set:{role:'Developer'}}
)

db.users.updateMany(
    {role:'Developer'},
    {$set:{isActive:true}}
)
/////////////////////////////////////////


/////////////////////////////////////////
db.users.deleteOne({name:'Rohit'})

db.users.deleteMany({isActive:true})
/////////////////////////////////////////



// Practice Questions (IMPORTANT)
//1️⃣ Insert 5 users with different roles
db.users.insertMany([
    {name:'Swapnil',age:25,role:'MERN Stack Developer'},
    {name:'Pratik',age:21,role:'React Develper'},
    {name:'Sushil',age:25,role:'UI/UX Designer'},
    {name:'Harshal',age:24,role:'Pharmacist'},
    {name:'vishwajeet',age:26,role:'Builer'}
])

// 2️⃣ Find all users older than 21
db.users.find({age:{$gt:21}})

// 3️⃣ Update one user’s role
db.users.updateOne(
    {name:'Swapnil'},
    {$set:{role:'Full Stack Developer'}}
)

// 4️⃣ Delete users younger than 23
db.users.deleteMany({age:{$lt:23}})

//5️⃣ Try findOne() vs find()
db.users.find({age:25})    //returns a cursor (multiple documents)

db.users.findOne({age:25}) //returns a single document



