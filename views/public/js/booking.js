function bookTicket() {
  const data = {
    passengerName: passengerName.value,
    age: age.value,
    gender: gender.value,
    trainNumber: trainNumber.value,
    journeyDate: journeyDate.value,
    seatsBooked: seatsBooked.value
  };

  fetch("/api/book", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  })
  .then(res => res.json())
  .then(data => alert(data.message));
}

