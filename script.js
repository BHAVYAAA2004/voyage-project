// Wait for the DOM to be fully loaded before running the script
document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Handle the "Save This Plan" button click ---
    const saveButton = document.getElementById('save-plan-btn');

    saveButton.addEventListener('click', () => {
        // Show the alert message from the video
        alert('This page says\nYour trip plan has been saved to your account.');
    });

    // --- 2. Handle the Chat Form Submission ---
    const chatForm = document.getElementById('chat-form');
    const chatInput = document.getElementById('chat-input-field');
    const chatMessages = document.getElementById('chat-messages');

    chatForm.addEventListener('submit', (event) => {
        // Prevent the form from refreshing the page
        event.preventDefault();

        // Get the text from the input field
        const messageText = chatInput.value.trim();

        // Only proceed if the message isn't empty
        if (messageText) {
            // Create a new paragraph element for the message
            const messageElement = document.createElement('p');
            messageElement.classList.add('user-message');
            messageElement.textContent = messageText;

            // Add the new message to the chat display
            chatMessages.appendChild(messageElement);

            // Clear the input field
            chatInput.value = '';

            // Optional: Scroll to the new message
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }
    });

});