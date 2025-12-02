import { useEffect, useState } from "react";
import flightNetworkServices from "../services/flighNetwork.service";

export default function ClusterAnalysis() {
  const [clusters, setClusters] = useState([]);

  const load = async () => {
    try{
      const res = await flightNetworkServices.getClusters();
      setClusters(res.data.clusters);
    }catch(e){
      console.log(e)
    }
  };

  useEffect(() => { load(); }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Airport Community Detection</h2>
      {clusters.map((c, i) => (
        <div key={i} className="mt-3 p-3 bg-gray-100 rounded">
          <p>Cluster {i + 1}: {c.join(", ")}</p>
        </div>
      ))}
    </div>
  );
}
