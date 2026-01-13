const params = new URLSearchParams(window.location.search);
const source = params.get("source");
const destination = params.get("destination");

fetch(`/api/trains?source=${source}&destination=${destination}`)
  .then(res => res.json())
  .then(data => {
    const div = document.getElementById("trainList");
    data.forEach(train => {
      div.innerHTML += `
        <div class="card">
          <h3>${train.trainName}</h3>
          <p>Train No: ${train.trainNumber}</p>
          <p>Seats: ${train.seatsAvailable}</p>
          <a href="booking.html">Book Now</a>
        </div>
      `;
    });
  });
