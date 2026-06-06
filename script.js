const countdownElement = {
  days: document.getElementById('days'),
  hours: document.getElementById('hours'),
  minutes: document.getElementById('minutes'),
  seconds: document.getElementById('seconds'),
};

const tournamentStart = new Date('June 11, 2026 12:00:00').getTime();

function updateCountdown() {
  const now = Date.now();
  const distance = tournamentStart - now;

  if (distance <= 0) {
    countdownElement.days.textContent = '00';
    countdownElement.hours.textContent = '00';
    countdownElement.minutes.textContent = '00';
    countdownElement.seconds.textContent = '00';
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  countdownElement.days.textContent = String(days).padStart(2, '0');
  countdownElement.hours.textContent = String(hours).padStart(2, '0');
  countdownElement.minutes.textContent = String(minutes).padStart(2, '0');
  countdownElement.seconds.textContent = String(seconds).padStart(2, '0');
}

updateCountdown();
setInterval(updateCountdown, 1000);
