function updateClock() {
  const now = new Date();

  const time = new Intl.DateTimeFormat([], {
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit'
  }).format(now);

  const date = new Intl.DateTimeFormat([], {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  }).format(now);

  document.getElementById('clock').textContent = time;
  document.getElementById('date').textContent = date;
}

updateClock();
setInterval(updateClock, 1000);
