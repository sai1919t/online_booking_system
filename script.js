document.getElementById("bookingForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const bookingInfo = {
    service: document.getElementById("service").value,
    date: document.getElementById("date").value,
    time: document.getElementById("time").value,
    name: document.getElementById("name").value,
    phone: document.getElementById("phone").value,
  };

  localStorage.setItem("bookingInfo", JSON.stringify(bookingInfo));

  window.location.href = "confirmation.html";
});
