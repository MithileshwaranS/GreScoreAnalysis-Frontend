import { useState, useEffect } from "react";

export default function UniversityPage() {
    const [universities, setUniversities] = useState([]);
    const [testCenters, setTestCenters] = useState([]);
    const [cities, setCities] = useState([]);

    useEffect(() => {
        fetch("/universities")
            .then(res => res.json())
            .then(data => setUniversities(data));
        
        fetch("/testcenters")
            .then(res => res.json())
            .then(data => setTestCenters(data));
        
        fetch("/cities")
            .then(res => res.json())
            .then(data => setCities(data));
    }, []);

    return (
        <div className="max-w-7xl mx-auto p-6 bg-gray-100 min-h-screen">
            <h2 className="text-4xl font-bold text-center mb-8">University & Test Center Details</h2>
            
            {/* Universities */}
            <div className="bg-white p-6 rounded-lg shadow-lg mb-6">
                <h3 className="text-2xl font-semibold mb-4">Universities</h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {universities.map((uni) => (
                        <div key={uni.uni_id} className="border p-4 rounded-lg shadow-md bg-gray-50">
                            <h4 className="text-xl font-bold">{uni.uni_name}</h4>
                            <p><strong>Acceptance Rate:</strong> {uni.acc_rate}%</p>
                            <p><strong>Graduation Rate:</strong> {uni.gra_rate}%</p>
                            <p><strong>Financial Aid:</strong> {uni.fee_aid ? "Available" : "Not Available"}</p>
                            <p><strong>Avg GRE Score:</strong> {uni.avg_gre_score}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Test Centers */}
            <div className="bg-white p-6 rounded-lg shadow-lg mb-6">
                <h3 className="text-2xl font-semibold mb-4">Test Centers</h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {testCenters.map((center) => (
                        <div key={center.tescen_id} className="border p-4 rounded-lg shadow-md bg-gray-50">
                            <h4 className="text-xl font-bold">{center.tescen_name}</h4>
                            <p><strong>City ID:</strong> {center.city_id}</p>
                            <p><strong>Capacity:</strong> {center.capacity}</p>
                            <p><strong>Occupancy:</strong> {center.occ_per}%</p>
                            <p><strong>Contact:</strong> {center.con_det}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Cities */}
            <div className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="text-2xl font-semibold mb-4">Cities</h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {cities.map((city) => (
                        <div key={city.city_id} className="border p-4 rounded-lg shadow-md bg-gray-50">
                            <h4 className="text-xl font-bold">{city.name}</h4>
                            <p><strong>Eligible Population:</strong> {city.eligi_popul}</p>
                            <p><strong>Population:</strong> {city.popul}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
