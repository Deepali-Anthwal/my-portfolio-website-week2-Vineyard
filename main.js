document.addEventListener('DOMContentLoaded', () => {

    // Hobby Interaction Enhancements
    const hobbyList = document.getElementById('hobby-list');
    const hobbyInput = document.getElementById('hobby-input');
    const addHobbyBtn = document.getElementById('add-hobby-btn');

    if (addHobbyBtn) {
        addHobbyBtn.addEventListener('click', () => {
            // Taking the input box text
            const text = hobbyInput.value.trim();

            if (text !== "") {
                // Creating the new list item
                const li = document.createElement('li');
                
                // Creating a span for the text
                const span = document.createElement('span');
                span.textContent = text;
                
                // Adding "Delete" button next to each list item
                const deleteBtn = document.createElement('button');
                deleteBtn.textContent = 'Delete';
                deleteBtn.className = 'delete-btn';
                
                // On click, removes that list item
                deleteBtn.onclick = function() {
                    li.remove();
                };

                // Adding text and button to the list
                li.appendChild(span);
                li.appendChild(deleteBtn);
                
                // Adding the <li> to the ordered list
                hobbyList.appendChild(li);

                //Clear the input box
                hobbyInput.value = "";
            } else {
                alert("Please enter a hobby benefit First!");
            }
        });
    }

    //Contact Form Interactivity
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            // Stop page from reloading
            event.preventDefault();
            
            //Displaying an alert confirming form submission
            alert("Your message has been submitted successfully!");
            
            // Clear the form
            contactForm.reset();
        });
    }

    // Dynamic Footer(Clock)
    function updateFooterDateTime() {
        const clockElement = document.getElementById('live-clock');
        if (clockElement) {
            const now = new Date();

            //Format: day, dd month yyyy, HH:mm:ss
            const dateOptions = { 
                weekday: 'long', 
                day: '2-digit', 
                month: 'long', 
                year: 'numeric' 
            };
            
            const dateStr = now.toLocaleDateString('en-GB', dateOptions); 
            const timeStr = now.toLocaleTimeString('en-GB', { hour12: false });

            clockElement.textContent = `${dateStr}, ${timeStr}`;
        }
    }

    setInterval(updateFooterDateTime, 1000);
    updateFooterDateTime(); // Call once immediately
});