import fs from "fs";

const cities = [
  { name: "Delhi", lat: 28.6139, lng: 77.209 },
  { name: "Mumbai", lat: 19.076, lng: 72.8777 },
  { name: "Hyderabad", lat: 17.385, lng: 78.4867 },
  { name: "Bangalore", lat: 12.9716, lng: 77.5946 },
  { name: "Chennai", lat: 13.0827, lng: 80.2707 }
];

const projects = [];

for (let i = 1; i <= 5000; i++) {
  const city = cities[i % cities.length];

  projects.push({
    id: i,
    projectName: `Infrastructure Project ${i} - ${city.name}`,
    latitude: city.lat + Math.random() * 0.05,
    longitude: city.lng + Math.random() * 0.05,
    status: i % 2 === 0 ? "Active" : "Completed",
    lastUpdated: "2026-01-15"
  });
}

fs.writeFileSync("db.json", JSON.stringify({ projects }, null, 2));
console.log("✅ db.json generated with 5000 rows");
