function order(item) {
  alert("🍔 You have ordered: " + item + " 🎉\nYour food is on the way!");
}

function trackOrder() {
  let id = document.getElementById("orderId").value;
  let statusText = document.getElementById("orderStatus");

  if (id.trim() === "") {
    statusText.innerText = "⚠️ Please enter a valid Order ID.";
    statusText.style.color = "red";
  } else {
    // Just random status for now (since no backend)
    let statuses = ["Preparing your food 🍳", "Out for delivery 🚚", "Delivered ✅"];
    let randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
    statusText.innerText = "Order " + id + ": " + randomStatus;
    statusText.style.color = "green";
  }
}
