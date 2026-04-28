const ocean = document.getElementById('balloon-ocean');
const typingArea = document.getElementById('typing-text');
const magicBtn = document.getElementById('magic-btn');

const colors = ['#fd79a8', '#fab1a0', '#ffeaa7', '#a29bfe', '#ff7675'];

// --- YOUR COMPLETED MESSAGE ---
const message = `Happy Birthday to Jadesola, 🥳✨ someone who is a true definition of a blessing! As you step into this new age, my heart and my prayers are with you. 

I pray that the Almighty goes before you this year to make every crooked path straight and every mountain level. May His grace be the wind beneath your wings, lifting you to heights you’ve only ever dreamed of. 🦅⭐ I pray that your hard work meets with divine favor, and that every door you knock on opens wide with opportunities that exceed your expectations. 🚪🔥

What makes you so special, Jadesola, is the incredible kindness you carry. ❤️🥺 You have a heart that is rare in this world—always giving, always listening, and always making the people around you feel like they truly matter. 💐🤲🏾 I pray that as you pour so much love into others, life pours back into you a hundredfold. 🌊💖 May you never lack, may your laughter be frequent, and may your peace of mind be guarded and preserved. 🌻🧘🏾‍♀️

May this new chapter be seasoned with success, good health, and an abundance of joy. You deserve the absolute best that this year has to offer. Enjoy every moment of your special day! 🎁🎈🎊`;

// id


// 1. CREATE CONTINUOUS BALLOONS
function createBalloon(isBurst = false) {
    const b = document.createElement('div');
    b.className = 'balloon';
    
    // Randomize size and appearance
    const size = isBurst ? Math.random() * 60 + 60 : Math.random() * 30 + 40;
    b.style.width = size + "px";
    b.style.height = (size * 1.3) + "px";
    b.style.left = Math.random() * 100 + "vw";
    b.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    b.style.opacity = 0.7;
    
    // Speed: Burst balloons are faster
    const duration = isBurst ? 2 + Math.random() * 2 : 6 + Math.random() * 4;
    b.style.animationDuration = duration + "s";

    ocean.appendChild(b);

    // Remove from memory once they leave the screen
    setTimeout(() => b.remove(), 10000);
}

// Start the parade (one balloon every 600ms)
setInterval(() => createBalloon(false), 600);

// 2. TYPING EFFECT
let charIndex = 0;
function typeEffect() {
    if (charIndex < message.length) {
        typingArea.innerHTML += message.charAt(charIndex);
        charIndex++;
        setTimeout(typeEffect, 45); // Speed of typing
    }
}

// Start typing after a small delay for the card to appear
setTimeout(typeEffect, 1200);

// 3. MAGIC BUTTON BURST
magicBtn.addEventListener('click', () => {
    magicBtn.innerText = "enjoy your day gurl! ❤️";
    magicBtn.style.background = "#e84393";
    
    // Release a burst of 25 balloons
    for(let i=0; i<25; i++) {
        setTimeout(() => createBalloon(true), i * 60);
    }
});