// the days of the week, and UTC time

function updateDateTime() {
  const currentDate = new Date();

  // Days of the week
  const daysOfWeek = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const daysIndex = currentDate.getDay();
  const currentDayOfTheWeek = daysOfWeek[daysIndex];
  document.querySelector('[data-testid="currentDayOfTheWeek"]').textContent =
    currentDayOfTheWeek;

  // UTC time in milliseconds
  const currentUTCTime = currentDate.getTime();
  document.querySelector('[data-testid="currentUTCTime"]').textContent =
    currentUTCTime;
}

// Run every second
setInterval(updateDateTime, 1000);

updateDateTime();
