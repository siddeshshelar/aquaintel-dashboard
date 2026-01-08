// Map
var map = L.map('map').setView([18.52, 73.85], 12);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);

// Layers
var floodNow = L.circle([18.52,73.85],{radius:1200,color:'orange',fillOpacity:0.4});
var flood6 = L.circle([18.53,73.85],{radius:2000,color:'red',fillOpacity:0.4});
var flood12 = L.circle([18.54,73.86],{radius:2800,color:'darkred',fillOpacity:0.4});

var shelter = L.marker([18.48,73.88]).bindPopup("Safe Shelter");
var route = L.polyline([[18.52,73.85],[18.50,73.87],[18.48,73.88]],{color:'lime',weight:4});
var lidar = L.rectangle([[18.51,73.83],[18.55,73.87]],{color:'purple',fillOpacity:0.2});

var floodLayers = [floodNow, flood6, flood12];
var currentFlood;

// Scenario
function applyScenario(){
    let rain = document.getElementById("rainfall").value;
    let dam = document.getElementById("dam").value;

    floodLayers.forEach(l => map.removeLayer(l));

    if(rain==="low") currentFlood = floodNow;
    if(rain==="medium") currentFlood = flood6;
    if(rain==="high") currentFlood = flood12;

    currentFlood.addTo(map);
    updateAlert(rain);
}

// Timeline animation
function playTimeline(){
    let i = 0;
    let seq = [floodNow, flood6, flood12];

    let interval = setInterval(()=>{
        floodLayers.forEach(l=>map.removeLayer(l));
        seq[i].addTo(map);
        updateAlert(i===0?"low":i===1?"medium":"high");
        i++;
        if(i===3) clearInterval(interval);
    },2000);
}

// Alerts
function updateAlert(level){
    let box = document.getElementById("alertBox");
    box.style.display="block";

    if(level==="low"){
        box.style.background="green";
        box.innerHTML="🟢 SAFE – No immediate action";
    }
    if(level==="medium"){
        box.style.background="orange";
        box.innerHTML="🟡 PREPARE – Possible flooding";
    }
    if(level==="high"){
        box.style.background="red";
        box.innerHTML="🔴 EVACUATE – High flood risk";
    }
}

// Layer toggle
function toggleLayer(layer){
    if(layer==="shelter") map.hasLayer(shelter)?map.removeLayer(shelter):shelter.addTo(map);
    if(layer==="route") map.hasLayer(route)?map.removeLayer(route):route.addTo(map);
    if(layer==="lidar") map.hasLayer(lidar)?map.removeLayer(lidar):lidar.addTo(map);
    if(layer==="flood" && currentFlood){
        map.hasLayer(currentFlood)?map.removeLayer(currentFlood):currentFlood.addTo(map);
    }
}

// Dark mode
document.getElementById("modeToggle").onclick = ()=>{
    document.body.classList.toggle("dark");

    // Improve mobile UX
if (window.innerWidth < 900) {
    map.setZoom(11);
}

};
