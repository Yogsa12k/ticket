function searchTrains() {
  const source = document.getElementById("source").value;
  const destination = document.getElementById("destination").value;

  window.location.href = `results.html?source=${source}&destination=${destination}`;
}
