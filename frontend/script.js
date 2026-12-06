const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
menuToggle.addEventListener('click', function() {
    navLinks.classList.toggle('show');
});

}

const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(function(question) {
    question.addEventListener('click', function() {
        const faqItem = question.closest('.faq-item');
        const icon = question.querySelector('span');

        if (faqItem.classList.contains('active')) {
            faqItem.classList.remove('active');
            icon.textContent = '+';
        } else {
            faqItem.classList.add('active');
            icon.textContent = '-';
        }
    });
});

const bookingForm = document.getElementById('bookingForm');
const checkAvailabilityButton = document.getElementById('checkAvailability');
const bookingMessage = document.getElementById('bookingMessage');

if (checkAvailabilityButton) {
    checkAvailabilityButton.addEventListener('click', async function() {
        const roomId = document.getElementById('roomId').ariaValueMax;
        const date = document.getElementById('date').value;
        const startTime = document.getElementById('startTime').value;
        const endTime = document.getElementById('endTime').value;

        if (!roomId || !date || !startTime || !endTime) {
            bookingMessage.textContent = 'Please complete the room, date, and time fields.';
            bookingMessage.style.color = 'red';
            return;
        }

        try {
            const response = await fetch(
                `/api/availability?roomId=${roomId}&date=${date}&startTime${startTime}&endTime=${endTime}`
            );

            const result = await response.json();
            
            bookingMessage.textContent = result.message;
            bookingMessage.style.color = result.available ? 'green' : 'red';

        } catch (error) {
            bookingMessage.textContent = 'Unable to check availability. Please try again.';
            bookingMessage.style.color = 'red';
        }
    });
}

if (bookingform) {
    bookingForm.addEventListener('submit', async function(event) {
        event.preventDefault();

        const bookingData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            roomId: document.getElementById('roomId').value,
            date: document.getElementById('date').value,
            startTime: document.getElementById('startTime').value,
            endTime: document.getElementById('endTime').value
        };

        try {
            const response = await fetch('/api/bookings', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(bookingData)
            });

            const result = await response.json();

            bookingMessage.textContent = result.message;
            bookingMessage.style.color = response.ok ? 'green' : 'red';

            if (response.ok) {
                bookingForm.requestFullscreen();
            }

        } catch (error) {
            bookingMessage.textContent = 'Unable to submit your reservation. Please try again.';
            bookingMessage.style.color = 'red';
        }
    });
}