// Book data
const books = [
    {
        id: 1,
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        price: "$12.99",
        image: "https://via.placeholder.com/200x300?text=The+Great+Gatsby"
    },
    {
        id: 2,
        title: "To Kill a Mockingbird",
        author: "Harper Lee",
        price: "$14.99",
        image: "https://via.placeholder.com/200x300?text=To+Kill+a+Mockingbird"
    },
    {
        id: 3,
        title: "1984",
        author: "George Orwell",
        price: "$11.99",
        image: "https://via.placeholder.com/200x300?text=1984"
    },
    {
        id: 4,
        title: "Pride and Prejudice",
        author: "Jane Austen",
        price: "$10.99",
        image: "https://via.placeholder.com/200x300?text=Pride+and+Prejudice"
    },
    {
        id: 5,
        title: "The Catcher in the Rye",
        author: "J.D. Salinger",
        price: "$13.99",
        image: "https://via.placeholder.com/200x300?text=The+Catcher+in+the+Rye"
    },
    {
        id: 6,
        title: "Lord of the Flies",
        author: "William Golding",
        price: "$12.49",
        image: "https://via.placeholder.com/200x300?text=Lord+of+the+Flies"
    }
];

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    const contentDiv = document.getElementById('content');
    const bookStoreDiv = document.getElementById('book-store');
    
    // Store references in global scope for other functions
    window.contentDiv = contentDiv;
    window.bookStoreDiv = bookStoreDiv;
    
    // Display home content by default
    changeContent('home');
    
    // Display books on books page
    if (window.location.hash === '#books' || !window.location.hash) {
        displayBooks();
    }
});

// Function to change content based on navigation
function changeContent(page) {
    const contentDiv = window.contentDiv;
    const bookStoreDiv = window.bookStoreDiv;
    
    if (!contentDiv) return;
    
    switch(page) {
        case 'home':
            contentDiv.innerHTML = `
                <h2>Welcome to Book Haven!</h2>
                <p>Discover your next favorite read in our curated collection of books.</p>
                <p>We offer a wide selection of classic literature, contemporary fiction, and non-fiction titles.</p>
            `;
            if (bookStoreDiv) bookStoreDiv.style.display = 'none';
            break;
            
        case 'books':
            contentDiv.innerHTML = '<h2>Our Book Collection</h2>';
            displayBooks();
            if (bookStoreDiv) {
                bookStoreDiv.style.display = 'flex';
            }
            break;
            
        case 'about':
            contentDiv.innerHTML = `
                <h2>About Book Haven</h2>
                <p>Book Haven is an independent bookstore dedicated to connecting readers with great literature.</p>
                <p>Founded in 2020, we've been serving book lovers in our community with carefully curated selections and personalized recommendations.</p>
                <p>Our mission is to foster a love of reading and create a welcoming space for all book enthusiasts.</p>
            `;
            if (bookStoreDiv) bookStoreDiv.style.display = 'none';
            break;
            
        case 'contact':
            contentDiv.innerHTML = `
                <h2>Contact Us</h2>
                <p>We'd love to hear from you! Reach out with any questions or feedback.</p>
                <form id="contact-form">
                    <div class="form-group">
                        <label for="name">Name:</label>
                        <input type="text" id="name" name="name" placeholder="Your Name" required>
                    </div>
                    <div class="form-group">
                        <label for="email">Email:</label>
                        <input type="email" id="email" name="email" placeholder="Your Email" required>
                    </div>
                    <div class="form-group">
                        <label for="message">Message:</label>
                        <textarea id="message" name="message" placeholder="Your Message" rows="4" required></textarea>
                    </div>
                    <button type="submit">Send Message</button>
                </form>
            `;
            if (bookStoreDiv) bookStoreDiv.style.display = 'none';
            
            // Add form submission handling
            const form = document.getElementById('contact-form');
            if (form) {
                form.addEventListener('submit', function(e) {
                    e.preventDefault();
                    alert('Thank you for your message! We will get back to you soon.');
                    form.reset();
                });
            }
            break;
            
        default:
            contentDiv.innerHTML = '<h2>Page not found!</h2>';
            if (bookStoreDiv) bookStoreDiv.style.display = 'none';
    }
}

// Function to display books
function displayBooks() {
    const bookStoreDiv = window.bookStoreDiv;
    
    if (!bookStoreDiv) return;
    
    bookStoreDiv.innerHTML = '';
    
    books.forEach(book => {
        const bookElement = document.createElement('div');
        bookElement.className = 'book-item';
        bookElement.innerHTML = `
            <img src="${book.image}" alt="${book.title}">
            <h3>${book.title}</h3>
            <p>by ${book.author}</p>
            <p class="price">${book.price}</p>
        `;
        
        bookElement.addEventListener('click', () => {
            alert(`You selected: ${book.title} by ${book.author}\\nPrice: ${book.price}\\n\\nIn a full implementation, this would open a detailed view or add to cart.`);
        });
        
        bookStoreDiv.appendChild(bookElement);
    });
}

// Optional: Add smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
