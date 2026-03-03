import React from "react";

function Awards() {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-6 p-5">
          <img src="media/images/largestBroker.svg" alt="" />
        </div>
        <div className="col-6 p-5 mt-3">
          <h1> Largest stock broker in India</h1>
          <p className="mb-5">
            {" "}
            2+ million zerodha clients contribute to vollumes in india daily by
            trading and invetsing in :
          </p>
          <div className="row">
            <div className="col-6">
              <ul>
                <li>mirza altamash</li>
                <li>mirza altamash</li>
                <li>mirza altamash</li>
              </ul>
            </div>
            <div className="col-6">
              <ul>
                <li>shiva saini</li>
                <li>shiva saini</li>
                <li>shiva saini</li>
              </ul>
            </div>
            <img src="media\images\pressLogos.png" style={{ width: "90%" }} alt=""/>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Awards;
