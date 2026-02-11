import mongoose from "mongoose";

const dbUrl = `${process.env.MONGO_URI}${process.env.DB_NAME}`;

//set up Schema and model
const MovieSchema = new mongoose.Schema({
  name: String,
  genre: String,
  Director: String,
  Rating: String
});
const Movie = mongoose.model("Movie", MovieSchema);

await mongoose.connect(dbUrl); // if your dbUrl has a user, you must use await.

//MONGODB FUNCTIONS
// async function connect() {
//   await mongoose.connect(dbUrl); //connect to mongodb
// }

//on initial load, ...
async function initializeMovies() {
  let movieArray = [
    {
      name: "Mad Max Fury Road",
      genre: "Action",
      Director: "George Miller",
      Rating: "PG-13"
    },
    {
      name: "Nightmare on Elm Street",
      genre: "Horror",
      Director: "Wes Craven",
      Rating: "R"
    },
    {
      name: "Edward Scissor Hands",
      genre: "Drama",
      Director: "Tim Burton",
      Rating: "PG-13"
    }
  ];
  await Movie.insertMany(movieArray);
}
//Get all movies from the movies collection
async function getMovies() {
  return await Movie.find({}); //return array for find all
}

//add a movie to the movies collection
async function addMovie(movieName, movieGenre, movieDirector, movieRating) {
  let newMovie = new Movie ({
    name: String(movieName),
    genre: String(movieGenre),
    Director: String(movieDirector),
    Rating: String(movieRating)
  });
  newMovie.save(); //save the new movie to the DB
}

//Function to update movie name
// Added for Lab 4
async function updateMovieRating(title, newRating) {
  //create the update set { $set: <JSON document> }
  //execute an updateOne() to update the link as selected via the filter
  await Movie.updateOne(
    {name: String(title)},
    {Rating: String(newRating)}
  )
}

//Function to the first matching delete movie by name
// Added for Lab 4
async function deleteMoviesByRating(movieRating) {
  try {
    await Movie.deleteMany( { Rating : movieRating } );
  } 
  catch (e) {
    print (e);
  }
}

export default {
  initializeMovies,
  getMovies,
  addMovie,
  updateMovieRating,
  deleteMoviesByRating
}