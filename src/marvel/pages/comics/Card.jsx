import Tilt from "react-parallax-tilt";
import c1 from "../../img/c1.jpg";
import c2 from "../../img/c2.jpg";
import c3 from "../../img/c3.jpg";
import c4 from "../../img/c4.jpg";
import c5 from "../../img/c5.jpg";
import c6 from "../../img/c6.jpg";

export default function Card() {
  return (
    <div>
      <section>
        <div className="container-fluid p-3 text-center">
          <div className="row p-2">
            <div className="col-md-2  p-2 ">
              <Tilt>
                <img
                  src={c1}
                  alt="img"
                  className="img-fluid"
                  loading="lazy"
                  decoding="async"
                  style={{ height: "20rem", width: "12rem" }}
                />
                <p>
                  <b>Extreme Carnage: Lasher (2021) #1</b>
                </p>
              </Tilt>
            </div>

            <div className="col-md-2  p-2 ">
              <Tilt>
                <img
                  src={c2}
                  alt="img"
                  className="p-2"
                  loading="lazy"
                  decoding="async"
                  style={{ height: "20rem", width: "12rem" }}
                />
                <p>
                  <b>Sinister War (2021) #2</b>
                </p>
              </Tilt>
            </div>
            <div className="col-md-2  p-2 ">
              <Tilt>
                <img
                  src={c3}
                  alt="img"
                  className="p-2"
                  loading="lazy"
                  decoding="async"
                  style={{ height: "20rem", width: "12rem" }}
                />
                <p>
                  <b> X-Men (2021) #2</b>
                </p>
              </Tilt>
            </div>
            <div className="col-md-2  p-2 ">
              <Tilt>
                <img
                  src={c4}
                  alt="img"
                  className="p-2"
                  loading="lazy"
                  decoding="async"
                  style={{ height: "20rem", width: "12rem" }}
                />
                <p>
                  <b>Deadpool: Black, White & Blood (2021) </b>
                </p>
              </Tilt>
            </div>
            <div className="col-md-2 p-2 ">
              <Tilt>
                <img
                  src={c5}
                  alt="img"
                  className="p-2"
                  loading="lazy"
                  decoding="async"
                  style={{ height: "20rem", width: "12rem" }}
                />
                <p>
                  <b>Guardians Of The Galaxy Annual (2021)</b>
                </p>
              </Tilt>
            </div>
            <div className="col-md-2  p-2 ">
              <Tilt>
                <img
                  src={c6}
                  alt="img"
                  className="p-2"
                  loading="lazy"
                  decoding="async"
                  style={{ height: "20rem", width: "12rem" }}
                />
                <p>
                  <b>Avengers (2018) #47</b>
                </p>
              </Tilt>
            </div>
          </div>
        </div>
      </section>
      <hr/>
    </div>
  );
}
