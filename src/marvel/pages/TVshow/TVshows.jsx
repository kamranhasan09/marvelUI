
import Series from "./series";
import seriesData from "../../data/series.json";
const TVshows = () => {
  return (
    <div className="bg-dark">
      <div className="container-fluid bg-danger  text-light p-4 text-center">
        <h1>Watch All Series of Marvel on Disney+ Hotstar</h1>
      </div>

      {seriesData.map((item) => {
        return (
          <Series name={item.name} img={item.img} release_date={item.release_date} description={item.description} />
        )
      })}
      
    </div>
  )
}

export default TVshows