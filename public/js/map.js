const mapDiv = document.getElementById("map");

if (mapDiv) {
    const coordinates = JSON.parse(mapDiv.dataset.coordinates);
    const title = mapDiv.dataset.title;

    console.log("Coordinates:", coordinates);
    console.log("Longitude:", coordinates[0]);
    console.log("Latitude:", coordinates[1]);

    const map = L.map("map").setView(
        [coordinates[1], coordinates[0]],
        13
    );

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
    }).addTo(map);

    L.marker([coordinates[1], coordinates[0]])
        .addTo(map)
        .bindPopup(title)
        .openPopup();
}