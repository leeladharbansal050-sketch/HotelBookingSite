const user = JSON.parse(localStorage.getItem('user') || 'null');
const isLoggedIn = localStorage.getItem('isLoggedIn');
// If no user logged in, redirect to sign-in
if (isLoggedIn !== "true") {
  window.location.href = 'login.html';
} else {

  const initials = user.name ? user.name[0].toUpperCase() : 'R';
  document.getElementById('avatar').textContent = initials;

  document.getElementById('Name').textContent = user.name || '—';
  document.getElementById('Email').textContent = user.email || '—';

  document.getElementById('detailName').textContent = user.name || '—';
  document.getElementById('detailEmail').textContent = user.email || '—';
  document.getElementById('detailPhone').textContent = user.phone || 'Not provided';


  
  let bookingsList;

  if (user.bookings) {
    bookingsList = user.bookings;
  } else if (user.lastBooking) {
    bookingsList = [user.lastBooking];
  } else {
    bookingsList = [];
  }

  if (bookingsList.length > 0) {
    const container = document.getElementById('bookingsContainer');
    container.innerHTML = ''; // clear empty state

   
    for (let i = bookingsList.length - 1; i >= 0; i--) {
      const b = bookingsList[i];

      let amountDisplay;
      if (b.amount) {
        amountDisplay = '₹' + b.amount;
      } else {
        amountDisplay = '—';
      }

      const card = document.createElement('div');
      card.className = 'booking-card';
      card.innerHTML = `
    <div class="booking-row">
      <div>
        <div class="booking-dest">${b.destination || 'Ramuli Hotel'}</div>
        <div class="booking-dates">
          Check-in: <span>${b.checkIn || '—'}</span> &nbsp;→&nbsp; Check-out: <span>${b.checkOut || '—'}</span>
        </div>
      </div>
      <span class="booking-status">${b.status || 'Confirmed'}</span>
    </div>
    <div class="booking">
      <div class="booking-item">
        <div class="bk-label">Room Type</div>
        <div class="bk-value">${b.roomType || '—'}</div>
      </div>
      <div class="booking-item">
        <div class="bk-label">Guests</div>
        <div class="bk-value">${b.guests || '—'}</div>
      </div>
      <div class="booking-item">
        <div class="bk-label">Booking ID</div>
        <div class="bk-value">${b.id || '—'}</div>
      </div>
      <div class="booking-item">
        <div class="bk-label">Total Amount Paid</div>
        <div class="bk-value">${amountDisplay}</div>
      </div>
    </div>`;
      container.appendChild(card);
    }
  }
}
