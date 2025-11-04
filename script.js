// Ajouter Leaflet via CDN
const scriptLeaflet = document.createElement('script');
scriptLeaflet.src = "https://unpkg.com/leaflet/dist/leaflet.js";
document.head.appendChild(scriptLeaflet);

const linkLeaflet = document.createElement('link');
linkLeaflet.rel = "stylesheet";
linkLeaflet.href = "https://unpkg.com/leaflet/dist/leaflet.css";
document.head.appendChild(linkLeaflet);

scriptLeaflet.onload = () => {
    const coords = [12.6392, -8.0029]; // Exemple : Bamako

    const map = L.map('map').setView(coords, 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '© OpenStreetMap'
    }).addTo(map);

    L.marker(coords).addTo(map)
        .bindPopup('Notre lieu est ici!')
        .openPopup();

    document.getElementById('get-directions').addEventListener('click', () => {
        window.open(`https://www.google.com/maps/dir/?api=1&destination=${coords[0]},${coords[1]}`, '_blank');
    });
};

// Gestion simple du formulaire
document.getElementById('contact-form').addEventListener('submit', (e)=>{
    e.preventDefault();
    alert("Merci pour votre message ! Nous vous répondrons bientôt.");
    e.target.reset();
});
