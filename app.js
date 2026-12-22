const menuButton = document.querySelector('.menu');
const navigation = document.querySelector('.nav-links');

if (menuButton && navigation) {
    menuButton.addEventListener('click', () => {
        const isOpen = navigation.classList.toggle('open');
        menuButton.setAttribute('aria-expanded', String(isOpen));
    });
}

let toastTimer;

function showToast(message) {
    const toast = document.querySelector('.toast');
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

document.querySelectorAll('[data-toast]').forEach(button => {
    button.addEventListener('click', () => showToast(button.dataset.toast));
});

const searchInput = document.querySelector('#rideSearch');
const timeSelect = document.querySelector('#rideTime');
const searchButton = document.querySelector('#rideFilter');

function filterRides() {
    const searchText = searchInput.value.trim().toLowerCase();
    const selectedDay = timeSelect.value;
    let visibleRides = 0;

    document.querySelectorAll('[data-ride]').forEach(ride => {
        const matchesText = ride.textContent.toLowerCase().includes(searchText);
        const matchesDay = selectedDay === 'all' || ride.dataset.day === selectedDay;

        ride.hidden = !(matchesText && matchesDay);
        if (!ride.hidden) visibleRides++;
    });

    document.querySelector('#noRides').hidden = visibleRides > 0;
}

if (searchInput && timeSelect && searchButton) {
    searchInput.addEventListener('input', filterRides);
    timeSelect.addEventListener('change', filterRides);
    searchButton.addEventListener('click', filterRides);
}

const driveForm = document.querySelector('#driveForm');

if (driveForm) {
    driveForm.addEventListener('submit', event => {
        event.preventDefault();

        const pickup = document.querySelector('#from').value.trim();
        const destination = document.querySelector('#to').value.trim();
        const date = document.querySelector('#date').value;
        const time = document.querySelector('#time').value;
        const seats = document.querySelector('#seats').value;
        const fare = document.querySelector('#fare').value;
        const preview = document.querySelector('#ridePreview');

        const fareText = fare === '' ? 'Fare not set' : '₹' + fare + ' per seat';
        preview.textContent = pickup + ' → ' + destination + ' | ' + date + ' at ' + time +
            ' | ' + seats + ' seat(s) | ' + fareText;
        preview.hidden = false;
    });
}
