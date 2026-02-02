import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Packages() {
  const [packages, setPackages] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/packages").then((res) => {
      setPackages(res.data);
    });
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4">Tour Packages</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {packages.map((pkg) => (
          <div key={pkg._id} className="border rounded p-4 shadow">
            <img src={pkg.image} alt={pkg.name} className="w-full h-40 object-cover" />
            <h3 className="mt-2 text-xl font-bold">{pkg.name}</h3>
            <p>{pkg.description.slice(0, 100)}...</p>
            <p className="text-green-600 font-bold">₹{pkg.price}</p>
            <Link
              to={`/booking/${pkg._id}`}
              className="inline-block mt-2 text-white bg-blue-600 px-4 py-2 rounded"
            >
              Book Now
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}