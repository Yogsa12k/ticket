fetch("/api/bookings")
  .then(res => res.json())
  .then(data => {
    const div = document.getElementById("bookingList");
    data.forEach(b => {
      div.innerHTML += `
        <div class="card">
          <p>PNR: ${b.bookingId}</p>
          <p>Name: ${b.passengerName}</p>
          <p>Train: ${b.trainNumber}</p>
          <p>Seats: ${b.seatsBooked}</p>
        </div>
      `;
    });
  });
