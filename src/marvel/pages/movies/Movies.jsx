import MovieCard from "./MovieCard";
import data from "../../data/movies.json";
import "./movie.css";

const Movies = () => {
  return (
    <div>
      <div className="container-fluid bg-danger text-light p-4 text-center ">
        <h1>Watch All Marvel Movies on Disney+ Hotstar</h1>
      </div>
      <div
        className="container-fluid   p-3 mb-5"
        style={{ background: "#fff" }}>
        <div className="row">
          {data.map((item, index) => {
            return (
              <div className="col" key={index}>
                <MovieCard
                  key={index}
                  img={item.img}
                  title={item.title}
                  date={item.date}
                  id={item.id}
                  ytlink={item.ytlink}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}


export default Movies;