import axios from "axios";
import { useEffect } from "react";
import { useState } from "react";

const App = () => {
  const [Card, setCard] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3000/api/card").then((res) => {
      console.log(res.data.cards);
      setCard(res.data.cards);
    });
  }, []);

  return (
    <div className="app">
      {Card.map((item, idx) => (
        <div key={idx} className="card">
          <div className="top">
            <h1>Identity Card</h1>
          </div>
          <div className="mid">
            <div className="left">
              <img
                src="https://media.istockphoto.com/id/1354059625/photo/small-girl-smiling-on-the-street.jpg?s=612x612&w=0&k=20&c=-uB2Bxk000liW7rwyZh5Xp81XU1NOP_VI12vKmj3ZdM="
                alt=""
              />
            </div>
            <div className="right">
              <div className="a">
                <h4>Name :</h4>
                <h3>{item.name}</h3>
              </div>
              <div className="b">
                <h4>Address :</h4>
                <h3>{item.address}</h3>
              </div>
              <div className="c">
                <div className="le">
                  <h4 className="br">
                    DOB : <span>{new Date(item.dob).toLocaleDateString()}</span>
                  </h4>
                  <h4>
                    Height : <span>{item.height}</span>
                  </h4>
                </div>
                <div className="ri">
                  <h4 className="br">
                    Blood Type : <span>{item.bloodType}</span>
                  </h4>
                  <h4>
                    Weight : <span>{item.weight}</span>
                  </h4>
                </div>
              </div>
              <div className="d">
                <h4>Parents :</h4>
                <h3>{item.parents.join(", ")}</h3>
              </div>
              <div className="e">
                <h4>
                  Contact One: <span>{item.contactOne}</span>
                </h4>
                <h4>
                  Contact Two: <span>{item.contactTwo}</span>
                </h4>
              </div>
            </div>
          </div>
          <div className="bottom">
            <hr className="one" />
            <hr className="two" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default App;
