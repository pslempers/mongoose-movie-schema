import mongoose from "mongoose";

const dbUrl = `${process.env.MONGO_URI}${process.env.DB_NAME}`;

//set up Schema and model
const PetSchema = new mongoose.Schema({
  name: String,
  type: String,
  breed: String,
  age: Number
});
const Pet = mongoose.model("Pet", PetSchema);

await mongoose.connect(dbUrl); // if your dbUrl has a user, you must use await.

//MONGODB FUNCTIONS
// async function connect() {
//   await mongoose.connect(dbUrl); //connect to mongodb
// }

//on initial load, ...
async function initializePets() {
  let petArray = [
    {
      name: "max",
      type: "dog",
      breed: "German Shepherd",
      age: 3
    },
    {
      name: "Fred",
      type: "fish",
      breed: "Koi",
      age: 1,
    },
    {
      name: "Edwawrd",
      type: "cat",
      breed: "Maine Coon",
      age: 4
    }
  ];
  await Pet.insertMany(petArray);
}
//Get all pets from the pets collection
async function getPets() {
  return await Pet.find({}); //return array for find all
}

//add a pet to the pets collection
async function addPet(petName, petType, petBreed, petAge) {
  let newPet = new Pet ({
    name:String(petName),
    type: String(petType),
    breed: String(petBreed),
    age:Number(petAge)
  });
  newPet.save(); //save the new pet to the DB
}

//Function to update pet name
async function updatePetName(oldName, newName) {
  await Pet.updateOne(
    { name: String(oldName) },
    { name: String(newName) }
  )
}

//Function to the first matching delete pet by name
async function deletePetByName(petName) {
  await Pet.deleteOne({ name: String(petName) });
}

export default {
  initializePets,
  getPets,
  addPet,
  updatePetName,
  deletePetByName
}