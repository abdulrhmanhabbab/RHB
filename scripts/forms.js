/* Local assignment demo: no network requests and no customer data storage. */
(() => {
  const booking = document.querySelector('#booking-form');
  const contact = document.querySelector('#contact-form');
  const bookingToggle = document.querySelector('#booking-toggle');
  bookingToggle.addEventListener('click', () => {
    const expanded = bookingToggle.getAttribute('aria-expanded') !== 'true';
    bookingToggle.setAttribute('aria-expanded', String(expanded));
    booking.classList.toggle('hidden', !expanded);
    booking.classList.toggle('grid', expanded);
    bookingToggle.querySelector('[data-booking-hint]').textContent = expanded ? 'Hide Your Details' : 'Enter Your Details';
  });
  const today = new Date();
  const localDate = date => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  const checkin = booking.elements.checkin;
  const checkout = booking.elements.checkout;
  checkin.min = localDate(today);
  function updateDates() {
    const next = new Date(`${checkin.value || localDate(today)}T12:00:00`);
    next.setDate(next.getDate() + 1);
    checkout.min = localDate(next);
    checkout.setCustomValidity(checkout.value && checkout.value <= checkin.value ? 'Check-out must be after check-in.' : '');
  }
  checkin.addEventListener('change', updateDates);
  checkout.addEventListener('change', updateDates);
  updateDates();
  booking.addEventListener('submit', event => {
    event.preventDefault();
    updateDates();
    if (!booking.reportValidity()) return;
    const status = document.querySelector('#booking-status');
    status.hidden = false;
    status.textContent = `Demo only: ${booking.elements.stay.selectedOptions[0].text}, ${checkin.value} to ${checkout.value}, ${booking.elements.guests.value}. Live availability is not connected; no reservation was made.`;
  });
  contact.addEventListener('submit', event => {
    event.preventDefault();
    if (!contact.reportValidity()) return;
    const status = document.querySelector('#contact-status');
    status.hidden = false;
    status.textContent = 'Demo only: your form is valid. No message has been sent. This assignment has no connected contact service.';
  });

  // Group 21: dismiss the price offer and return focus to the hero booking link.
  const offer = document.querySelector('#best-price-offer');
  const close = offer?.querySelector('[data-close-price-offer]');
  close?.addEventListener('click', () => {
    offer.hidden = true;
    document.querySelector('section[aria-labelledby="hero-title"] a[href="#availability"]')?.focus({ preventScroll: true });
  });
})();
