function loadEvents() {
  const events = JSON.parse(localStorage.getItem("events")) || [];
  const today = new Date().toISOString().split("T")[0];

  let output = "";
  let todayCount = 0;

  events.forEach((e, index) => {
    let isToday = e.date === today;
    if (isToday) todayCount++;

    output += `<li class="${isToday ? 'today' : ''}">
      ${e.title} - ${e.date} ${e.time}
      <button onclick="deleteEvent(${index})">❌</button>
    </li>`;
  });

  document.getElementById("eventList").innerHTML = output;
  document.getElementById("total").innerText = events.length;
  document.getElementById("todayCount").innerText = todayCount;
}

// Add Event
function addEvent() {
  const title = document.getElementById("title").value;
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;

  if (!title || !date || !time) {
    document.getElementById("msg").innerText = "⚠ Fill all fields!";
    return;
  }

  const events = JSON.parse(localStorage.getItem("events")) || [];
  events.push({ title, date, time });

  localStorage.setItem("events", JSON.stringify(events));

  document.getElementById("msg").innerText = "✅ Event Added!";
  
  loadEvents();
}

// Delete
function deleteEvent(index) {
  let events = JSON.parse(localStorage.getItem("events"));
  events.splice(index, 1);
  localStorage.setItem("events", JSON.stringify(events));
  loadEvents();
}

// Clear all
function clearAll() {
  localStorage.removeItem("events");
  loadEvents();
}

loadEvents();