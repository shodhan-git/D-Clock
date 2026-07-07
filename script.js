const hh = document.getElementById('hh');
const mm = document.getElementById('mm');
const ss = document.getElementById('ss');
const meridiem = document.getElementById('meridiem');
const dateLine = document.getElementById('dateLine');

const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function pad(num) {
  return String(num).padStart(2, '0');
}

function updateClock() {
  const now = new Date();

  let hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  const isPM = hours >= 12;
  hours = hours % 12;
  if (hours === 0) hours = 12;

  hh.textContent = pad(hours);
  mm.textContent = pad(minutes);
  ss.textContent = pad(seconds);
  meridiem.textContent = isPM ? 'PM' : 'AM';

  const dayName = days[now.getDay()];
  const monthName = months[now.getMonth()];
  const date = now.getDate();

  dateLine.textContent = `${dayName}, ${monthName} ${date}`;
}

updateClock();
setInterval(updateClock, 1000);
