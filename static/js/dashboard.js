const toggleBtn = document.getElementById("dark-mode-toggle");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");
});

// Set initial theme
document.body.classList.add("light");

// Fake data for demo
const data = {
  totalSites: 120,
  onlineSites: 95,
  offlineSites: 25,
  recentOffline: [
    "Site A - Limpopo",
    "Site B - Free State",
    "Site C - Eastern Cape",
    "Site D - Mpumalanga",
    "Site E - Northern Cape",
    "Site F - Free State",
    "Site G - Limpopo",
    "Site H - Eastern Cape",
    "Site I - Mpumalanga",
    "Site J - Northern Cape"
  ],
  provinceStatus: {
    "Northern Cape": [6, 2],
    "Eastern Cape": [10, 3],
    "Free State": [12, 4],
    "Limpopo": [15, 5],
    "Mpumalanga": [9, 1]
  }
};

// Fill cards
document.getElementById("total-sites").textContent = data.totalSites;
document.getElementById("online-sites").textContent = data.onlineSites;
document.getElementById("offline-sites").textContent = data.offlineSites;

// Populate recently offline list
const list = document.getElementById("offline-list");
data.recentOffline.forEach(site => {
  const li = document.createElement("li");
  li.textContent = site;
  list.appendChild(li);
});

// Province bars
const barList = document.getElementById("province-bars");
for (const [province, [online, offline]] of Object.entries(data.provinceStatus)) {
  const total = online + offline;
  const percentGreen = Math.round((online / total) * 100);
  const li = document.createElement("li");
  li.innerHTML = `
    ${province}
    <div class="status-bar" style="background: linear-gradient(to right, green ${percentGreen}%, red ${100 - percentGreen}%);"></div>
  `;
  barList.appendChild(li);
}

// Initialize map
const map = L.map('sa-map').setView([-30.5595, 22.9375], 5); // Centered on South Africa
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// Province color codes
const provinceColors = {
  "Northern Cape": "red",
  "Eastern Cape": "blue",
  "Free State": "purple",
  "Limpopo": "orange",
  "Mpumalanga": "green"
};

// Fake sites data
const sites = [
  { name: "Site A", lat: -28.7, lon: 23.0, province: "Northern Cape" },
  { name: "Site B", lat: -33.0, lon: 27.0, province: "Eastern Cape" },
  { name: "Site C", lat: -29.0, lon: 26.0, province: "Free State" },
  { name: "Site D", lat: -23.0, lon: 29.5, province: "Limpopo" },
  { name: "Site E", lat: -25.0, lon: 30.5, province: "Mpumalanga" }
];

sites.forEach(site => {
  L.circleMarker([site.lat, site.lon], {
    radius: 8,
    fillColor: provinceColors[site.province],
    fillOpacity: 0.8,
    color: '#000',
    weight: 1
  }).bindPopup(`<strong>${site.name}</strong><br>${site.province}`).addTo(map);
});

