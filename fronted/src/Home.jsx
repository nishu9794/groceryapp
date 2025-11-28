import React from "react";
import Freebook from "./component/Freebook";

function Home() {
  return (
    <div className="">
      <div className=" container flex flex-col md:flex-row ">
        <div className=" w-full md:w-1/2">
          <h1 className=" text-2xl pt-6 font-bold m-5">
            {" "}
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus ex{" "}
            <span className=" text-red-700">
              {" "}
              voluptatem accusantium numquam dolorum illo ea, quidem
              exercitationem iste quis.{" "}
            </span>
          </h1>

          <h1 className="pt-15 m-3">
            {" "}
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quos,
            dolores!
          </h1>

          <div className="  md:pt-12 m-10">
            <div className="join">
              <div>
                <label className="input validator join-item">
                  <svg
                    className="h-[1em] opacity-50"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                  >
                    <g
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      strokeWidth="2.5"
                      fill="none"
                      stroke="currentColor"
                    >
                      <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                    </g>
                  </svg>
                  <input type="email" placeholder="mail@site.com" required />
                </label>
                <div className="validator-hint hidden">
                  Enter valid email address
                </div>
              </div>
              <button className="btn btn-neutral join-item">Join</button>
            </div>
          </div>
        </div>
        <div className="  w-full md:w-1/2">
          <img
            src="https://img.freepik.com/free-vector/hand-drawn-flat-design-stack-books_23-2149342941.jpg?semt=ais_hybrid&w=740"
            className="w-full h-90  md:w-full md:h-100 m-5"
            alt=""
          />
        </div>
      </div>

<div>
    <h1 className="text-center mt-4   md:text-2xl text-red-500 font-bold md:mt-4"> free books</h1>


<Freebook/>

</div>

    </div>
  );
}

export default Home;
