// Get references to the elements
const popup = document.getElementById('popup');
const popupText = document.getElementById('popup-text');
const popupGif = document.getElementById('popup-gif');

// Run popup click only once
popup.addEventListener('click', function handler() {
    popupGif.src = "https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExYmgxMWdvN21vbmR3eHZpamJpMXRyZXQ1NWZ4bHVwOWt0MGp0amUwMiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/2aw9gwZlltbdX92b4w/giphy.gif";
    popupText.textContent = "Could you please unblock me my love? I miss you :(";

    showButtons();

    popup.removeEventListener('click', handler);
});

// Create Yes/No buttons
function showButtons() {
    // Create a container for the buttons
    const buttonContainer = document.createElement('div');
    buttonContainer.id = "popup-buttons";

    const yesButton = document.createElement('button');
    yesButton.textContent = "Yes";

    const noButton = document.createElement('button');
    noButton.textContent = "No";

    // Start inside popup in normal flow
    noButton.style.position = "static";

    // Append buttons to the container
    buttonContainer.appendChild(yesButton);
    buttonContainer.appendChild(noButton);

    // Append container to popup
    popup.appendChild(buttonContainer);

    // YES BUTTON CLICK
    yesButton.addEventListener('click', function (e) {
        e.stopPropagation();
        popupText.textContent = "Thank you so much. You mean the world to me and I am super grateful every day to be with you 🥹❤️";
        cleanupButtons(yesButton, noButton);
    });

    // NO BUTTON CLICK
    noButton.addEventListener('click', function (e) {
        e.stopPropagation();
        popupText.textContent = "Oh no :(( I beg you to reconsider.. I am so sorry Tahmid. Please come back to me.";
        cleanupButtons(yesButton, noButton);
    });

    // NO BUTTON RUNS AWAY on hover
    noButton.addEventListener('mouseenter', function () {
        // Switch to fixed so it can move freely
        noButton.style.position = "fixed";
        noButton.style.zIndex = "9999";
        moveButtonRandomly(noButton);
        // Move it to body so it's not constrained by popup
        document.body.appendChild(noButton);
    });
}

// Move the No button to a random position
function moveButtonRandomly(button) {
    const buttonRect = button.getBoundingClientRect();
    const padding = 20;

    // Get GIF position
    const gifRect = popupGif.getBoundingClientRect();

    // Max horizontal position
    const maxX = window.innerWidth - buttonRect.width - padding;

    // Min vertical position: just below GIF
    const minY = gifRect.bottom + padding;

    // Max vertical position: bottom of viewport
    const maxY = window.innerHeight - buttonRect.height - padding;

    // Random coordinates
    const randomX = Math.random() * maxX + padding / 2;
    const randomY = Math.random() * (maxY - minY) + minY;

    button.style.left = randomX + "px";
    button.style.top = randomY + "px";
}
// Remove buttons
function cleanupButtons(yes, no) {
    if (yes.parentNode) yes.parentNode.removeChild(yes);
    if (no.parentNode) no.parentNode.removeChild(no);
}