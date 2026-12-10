import Tilt from "react-parallax-tilt";

const Series = (prop) => {
  return (
    <>
      <div className="container text-light" id="tvshows">
        <div className="row">
          <div className="col-lg-6 col-md-6 col-12">
            <div className="">
              <div className="p-5">
                <Tilt>
                  <img
                    src={prop.img}
                    className="img-fluid"
                    alt={prop.name}
                    loading="lazy"
                    decoding="async"
                  />
                </Tilt>
              </div>
            </div>
          </div>
          <div className="col-lg-6 col-md-6 col-12 ">
            <div>
              <div className="p-5">
                <h1 className=" text-center ">{prop.name}</h1>
                <h4 className=" text-center">
                  {prop.release_date}
                </h4>
                <hr />
                <p className="">{prop.description}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <hr />
    </>
  );
};

export default Series;
