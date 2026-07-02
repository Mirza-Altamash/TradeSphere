import React from "react";

function Universe() {
  return (
    <div className="container  mt-5">
      <div className="row text-center">
          <h1> The Zerodha Universe </h1>
          <p className="mt-2 p-2">
            {" "}
            Extend your trading and investment experience even further with our
            partner platforms
          </p>
        

        <div className="col-3 p-3 mt-5 " style={{marginLeft:"150px"}}>
          <img src="/media/images/zerodhaFundhouse.png" style={{height:"auto" , width:"50%"}} alt=""/>
          <p className="text-small text-muted p-3">
            {" "}
            Our asset management venture that is creating simple and transparent
            index funds to help you save for your goals.
          </p>
        </div>
        <div className="col-3 p-3 mt-5">
          <img src="/media/images/sensibullLogo.svg" style={{height:"auto" , width:"50%"}} alt="" />
          <p className="text-small text-muted p-3">
            {" "}
           Options trading platform that lets you
create strategies, analyze positions, and examine
data points like open interest, FII/DII, and more.

          </p>
        </div>
        <div className="col-3 p-3 mt-5 ">
          <img src="/media/images/tijori.svg" style={{height:"auto" , width:"50%"}} alt=""/>
          <p className="text-small text-muted p-3">
            {" "}
          Investment research platform
that offers detailed insights on stocks,
sectors, supply chains, and more.
          </p>
        </div>
          <div className="col-3 p-3 mt-3 " style={{marginLeft:"150px"}}>
          <img src="/media/images/streak-logo1.png" style={{height:"auto" , width:"50%"}} alt="" />
          <p className="text-small text-muted p-3">
            {" "}
       Systematic trading platform
that allows you to create and backtest
strategies without coding.
          </p>
        </div>
          <div className="col-3  p-3 mt-3">
          <img src="/media/images/smallcaseLogo.png" style={{height:"auto" , width:"50%"}} alt=""/>
          <p className="text-small text-muted p-3">
            {" "}
            Our asset management venture that is creating simple and transparent
            index funds to help you save for your goals.
          </p>
        </div>
          <div className="col-3 p-3 mt-3 ">
          <img src="/media/images/dittoLogo.png"  style={{height:"auto" , width:"50%"}} alt=""/>
          <p className="text-small text-muted p-3">
            {" "}
          Personalized advice on life
and health insurance. No spam
and no mis-selling.
Sign up for free
          </p>
        </div>
      </div>
    </div>
  );
}

export default Universe;
