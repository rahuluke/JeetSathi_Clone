interface Mid4 {
  title: string;
  description: string;
  imgSrc: string;
}

const benefits: Mid4[] = [
  {
    title: "Daily Routine Guidance",
    description: "Stay disciplined and consistent.",
    imgSrc: "https://jeetsarthi.com/wp-content/uploads/2025/09/daily-schedule.svg",
  },
  {
    title: "Tips & Tricks from Toppers",
    description: "Learn what actually works in the exam.",
    imgSrc: "https://jeetsarthi.com/wp-content/uploads/2025/09/tips-tricks.svg",
  },
  {
    title: "Interactive Sessions",
    description: "Insights on exam patterns and preparation hacks.",
    imgSrc: "https://jeetsarthi.com/wp-content/uploads/2025/09/interactive.svg",
  },
  {
    title: "Dedicated One-on-One Mentorship",
    description: "Personalized support at every step.",
    imgSrc: "https://jeetsarthi.com/wp-content/uploads/2025/09/one-one-one-3.svg",
  },
];

const Mid4: React.FC = () => {
  return (
    <section className="flex flex-col sm:flex-row w-[70%] mx-auto items-center mt-10 bg-white py-16 sm:px-10">
      
      {/* LEFT IMAGE */}
      <div className="sm:w-1/1 w-full flex items-center justify-center mb-10 sm:mb-0">
        <div className="bg-sky-700 rounded-full w-49 h-auto flex items-center justify-center sm:w-150 sm:h-150">
          <img
            src="https://jeetsarthi.com/wp-content/uploads/2025/09/indian-student-web.webp"
            alt="Mentorship Illustration"
            className="w-[85%] h-auto object-cover rounded-full"
          />
        </div>
      </div>

      {/* RIGHT CONTENT */}
      <div className="sm:w-2/3 w-full flex flex-col justify-center px-6">
        <h2 className="text-3xl sm:text-4xl font-bold mb-8 text-gray-900 text-center sm:text-left">
          Exclusive{" "}
          <span className="text-sky-700">
            J
            <span className="text-green-600">EET</span> SARTHI
          </span>{" "}
          Benefits
        </h2>

        {/* Benefits Grid */}
        <div className="max-w-3xl grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 relative mx-auto">
          {/* Top row */}
          {benefits.slice(0, 2).map((benefit, index) => (
            <div
              key={index}
              className="flex flex-row items-start text-left py-3 sm:py-4 bg-white rounded-lg"
            >
              <img
                src={benefit.imgSrc}
                alt={benefit.title}
                className="w-16 h-16 mb-3 sm:mb-0 sm:mr-4"
              />
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-1">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 text-sm max-w-xs">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}

          {/* Border between rows */}
          <div className="sm:col-span-2 border-t border-gray-400 w-full mx-auto my-3" />

          {/* Bottom row */}
          {benefits.slice(2).map((benefit, index) => (
            <div
              key={index}
              className="flex flex-row items-start text-left py-3 sm:py-4 bg-white rounded-lg"
            >
              <img
                src={benefit.imgSrc}
                alt={benefit.title}
                className="w-16 h-16 mb-3 sm:mb-0 sm:mr-4"
              />
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-1">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 text-sm max-w-xs">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Button */}
        <div className="text-center sm:text-left mt-8">
          <button className="bg-sky-700 text-white font-semibold text-lg py-3 px-8 rounded-md hover:bg-blue-700 transition">
            Enroll For Mentorship
          </button>
        </div>
      </div>
    </section>
  );
};

export default Mid4;