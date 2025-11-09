document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault();
    alert('Thank you for reaching out! We will get back to you soon.');
    this.reset();
});

// Fetch inspirational quote from public API


document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault();
    alert('Thank you for reaching out! We will get back to you soon.');
    this.reset();
});

// Fetch inspirational quote from public API
function fetchQuote() {
    fetch('https://api.quotable.io/random')
        .then(response => response.json())
        .then(data => {
            document.getElementById('quote').innerText = `"${data.content}"`;
            document.getElementById('author').innerText = `- ${data.author}`;
        })
        .catch(() => {
            document.getElementById('quote').innerText = 'Could not load quote.';
            document.getElementById('author').innerText = '';
        });
}

fetchQuote();

