import { useState } from "react";

const cities = [
  "Delhi",
  "Mumbai",
  "Bangalore",
  "Kolkata",
  "Hyderabad",
  "Chennai"
];

export default function Dashboard() {
  // const [src, setSrc] = useState("");
  // const [dest, setDest] = useState("");

  // const handleSearch = () => {
  //   if (!src || !dest) {
  //     alert("Please select both source and destination");
  //     return;
  //   }
  //   alert(`Searching shortest path from ${src} to ${dest}...`);
  //   // You can replace alert with navigation or API call
  // };

  const steps = [
    {
      title: "Upload Dataset",
      desc: "Start by uploading your flight datasets in CSV or Excel format. Our system supports multiple datasets to compare and analyze."
    },
    {
      title: "Visualize Flight Network",
      desc: "Explore interactive visual maps of flight routes connecting various cities, giving you a clear picture of the airline network structure."
    },
    {
      title: "Identify Hubs",
      desc: "Discover key hub airports by analyzing connectivity and flight frequency. Understand which cities serve as major transit points."
    },
    {
      title: "Find Shortest Route",
      desc: "Use our intelligent pathfinding algorithm to find the shortest and most cost-effective routes between cities."
    },
    {
      title: "View Communities",
      desc: "Detect clusters or communities within the airline network that reveal regional or operational groupings."
    }
  ];

  return (
    <div className=" mx-auto flex flex-col min-h-screen p-8 space-y-12 bg-slate-50">
      <div className="flex-grow">
        <header className="text-center mx-auto mb-10">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            Airline Network Analysis System ✈️
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed">
            Welcome to the Airline Network Analysis System, your comprehensive solution
            for analyzing, visualizing, and optimizing airline routes. Whether you're a
            data analyst, airline operator, or aviation enthusiast, this platform
            provides the tools you need to gain insights into complex flight networks.
          </p>
          <p className="text-gray-600 mt-4">
            Navigate through the intuitive steps below to start uploading your datasets,
            visualize connections, identify key hubs, calculate shortest flight paths,
            and uncover community clusters within the network.
          </p>
        </header>

        {/* Project Flow Steps with descriptions */}
        <section className="bg-white p-8 rounded-2xl shadow-md">
          <h2 className="text-3xl font-semibold mb-8 text-slate-800 text-center">Project Flow Steps</h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-8 mx-auto text-slate-700">
            {steps.map(({ title, desc }, i) => (
              <li key={title} className="flex space-x-5 items-start">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-slate-700 text-white flex items-center justify-center text-xl font-bold">
                  {i + 1}
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-1">{title}</h3>
                  <p className="text-gray-600">{desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Add some more description about shortest path and cities */}
        <section className="mt-12 mx-auto text-center text-slate-700">
          <h2 className="text-2xl font-semibold mb-4">Example Shortest Path Cities</h2>
          <p className="mb-4">
            We currently support shortest path searches between the following major cities:
          </p>
          <div className="inline-flex flex-wrap justify-center gap-3">
            {cities.map((city) => (
              <span
                key={city}
                className="bg-slate-200 text-slate-800 rounded-full px-4 py-2 font-medium shadow-sm"
              >
                {city}
              </span>
            ))}
          </div>
          <p className="mt-6 text-gray-600 italic text-sm">
            (More cities and datasets coming soon!)
          </p>
        </section>

        {/* Uncomment below to enable shortest path UI on dashboard */}
        {/* <section className="bg-white p-6 rounded-2xl shadow-md max-w-md mx-auto mt-12">
          <h2 className="text-2xl font-semibold mb-4 text-slate-700">Find Shortest Path</h2>
          <div className="flex flex-col gap-4">
            <select
              value={src}
              onChange={(e) => setSrc(e.target.value)}
              className="p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500"
            >
              <option value="">Select Source City</option>
              {cities.map((city) => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>

            <select
              value={dest}
              onChange={(e) => setDest(e.target.value)}
              className="p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500"
            >
              <option value="">Select Destination City</option>
              {cities.map((city) => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>

            <button
              onClick={handleSearch}
              className="bg-slate-700 text-white font-semibold py-3 rounded-lg hover:bg-slate-800 transition"
            >
              Search
            </button>
          </div>
        </section> */}
      </div>

      
    </div>
  );
}
