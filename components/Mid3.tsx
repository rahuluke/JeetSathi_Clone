import React from "react";

const Mid3: React.FC = () => {
  return (
    <section className=" w-full h-auto font-sans bg-white">
              <div className="">
                <h1 className="text-center text-[48px] text-sky-700 font-bold p-10">How J<span className="text-emerald-500">EET</span>SARTHI Mentorship Works?</h1>
              </div>

          <div className="ml-70">
              <div className=" grid grid-cols-3 place-content-around gap-1">
                   <div className="bg-white w-60 h-70 text-center rounded-[20%] m-4">
                  <div className="w-60 text-center p-2"> 
                    <img className="mx-auto w-35 h-auto pt-10" src="https://jeetsarthi.com/wp-content/uploads/2025/09/onboarding.svg" alt="" />
                  </div> 
                    <div className="text-center">
                            <h3  className="text-xl font-semibold text-emerald-500 ">Onboarding</h3> 
                            <p  className="text-md text-black w-fit mt-1">Understand your goals & challenges.</p>
                    </div>
              </div>
               <div className="bg-white w-60 h-70 text-center rounded-[20%] m-4">
                  <div className="w-60 text-center p-2"> 
                    <img className="mx-auto w-35 h-auto pt-10" src="https://jeetsarthi.com/wp-content/uploads/2025/09/review.svg" alt="" />
                  </div> 
                    <div className="text-center">
                            <h3  className="text-xl font-semibold text-emerald-500 ">Daily Support</h3> 
                            <p  className="text-md text-black w-fit mt-1"> Junior mentor checks in regularly.</p>
                    </div>
              </div>
               <div className="bg-white w-60 h-70 text-center rounded-[20%] m-4">
                  <div className="w-60 text-center p-2"> 
                    <img className="mx-auto w-35 h-auto pt-10" src="https://jeetsarthi.com/wp-content/uploads/2025/09/result.svg" alt="" />
                  </div> 
                    <div className="text-center">
                            <h3  className="text-xl font-semibold text-emerald-500 ">Result</h3> 
                            <p  className="text-md text-black w-fit mt-1">Result Consistency + confidence = success.</p>
                    </div>
              </div>
            </div>
          </div>

            <div className="relative ">
                  <div className="w-[77%] h-[4px] bg-emerald-500 my-4 ml-60 "></div>
                 <div >
                   <div className="relative left-[23%] bottom-8 w-6 h-6 rounded-full bg-emerald-500 py-1 px-1 flex items-center justify-center">
                    <div className="w-4 h-4  rounded-full bg-emerald-800"></div>
                  </div>
                    <div className="relative left-[36%] bottom-14 w-6 h-6 rounded-full bg-emerald-500 py-1 px-1 flex items-center justify-center">
                    <div className="w-4 h-4  rounded-full bg-emerald-800"></div>
                  </div>
                   <div className="relative left-[50%] bottom-20 w-6 h-6 rounded-full bg-emerald-500 py-1 px-1 flex items-center justify-center">
                    <div className="w-4 h-4  rounded-full bg-emerald-800"></div>
                  </div>
                     <div className="relative left-[64%] bottom-26 w-6 h-6 rounded-full bg-emerald-500 py-1 px-1 flex items-center justify-center">
                    <div className="w-4 h-4  rounded-full bg-emerald-800"></div>
                  </div>
                    <div className="relative left-[78%] bottom-32 w-6 h-6 rounded-full bg-emerald-500 py-1 px-1 flex items-center justify-center">
                    <div className="w-4 h-4  rounded-full bg-emerald-800"></div>
                  </div>
                 
                 </div>
            </div>

            <div className="">
              <div className="relative mr-60 w-[44%] ml-[30%] -top-36">
                <div className="flex items-center justify-between">
                    <div className=" bg-white w-60 h-70 text-center rounded-[20%] m-4">
                  <div className="w-60 text-center p-2"> 
                    <img className="mx-auto w-35 h-auto pt-10" src="https://jeetsarthi.com/wp-content/uploads/2025/09/roadmap.svg" alt="" />
                  </div> 
                    <div className="text-center">
                            <h3  className="text-xl font-semibold text-emerald-500 ">Personal Roadmap</h3> 
                            <p  className="text-md text-black w-fit mt-1">Senior mentor sets your plan.</p>
                    </div>
                      </div>
                    <div className="bg-white w-60 h-70 text-center rounded-[20%] m-4">
                  <div className="w-60 text-center p-2"> 
                    <img className="mx-auto w-35 h-auto pt-10" src="https://jeetsarthi.com/wp-content/uploads/2025/09/progress2.svg" alt="" />
                  </div> 
                    <div className="text-center">
                            <h3  className="text-xl font-semibold text-emerald-500 ">Review & Adjust</h3> 
                            <p  className="text-md text-black w-fit mt-1">Senior mentor tracks performance weekly.</p>
                    </div>
                    </div>
                </div>
              </div>
            </div>
       
             <div className="text-center -mt-30">
              <button className="bg-sky-700 text-white font-semibold text-lg py-3 px-8 rounded-md hover:bg-blue-700 transition">Enroll For Mentorship</button>
             </div>
    </section>
  );
};

export default Mid3;