// ==========================================
// ELEMENTS
// ==========================================

const questionScreen = document.getElementById("questionScreen");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const cakeScreen = document.getElementById("cakeScreen");
const blowBtn = document.getElementById("blowBtn");

const finalScreen = document.getElementById("finalScreen");
const hugAnimationScreen = document.getElementById("hugAnimationScreen");
const thoughtBubble = document.getElementById("thoughtBubble");

const nextSurpriseBtn = document.getElementById("nextSurpriseBtn");

const openLetterBtn = document.getElementById("openLetterBtn");
const letterBox = document.getElementById("letterBox");
const letterText = document.getElementById("letterText");

const homeScreen = document.getElementById("homeScreen");

const giftBox = document.getElementById("giftBox");

const pinScreen = document.getElementById("pinScreen");
const pinInput = document.getElementById("pinInput");
const unlockBtn = document.getElementById("unlockBtn");

const welcomeScreen = document.getElementById("welcomeScreen");
const typingText = document.getElementById("typingText");
const continueBtn = document.getElementById("continueBtn");

const galleryScreen = document.getElementById("galleryScreen");

const galleryImage = document.getElementById("galleryImage");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const memoryTitle = document.getElementById("memoryTitle");
const photoCaption = document.getElementById("photoCaption");
const memoryDate = document.getElementById("memoryDate");
const memoryPlace = document.getElementById("memoryPlace");

const memoryContinueBtn = document.getElementById("memoryContinueBtn");

const letterScreen = document.getElementById("letterScreen");

// ==========================================
// SOUNDS
// ==========================================

const clickSound = new Audio("sounds/click.mp3");
const typeSound = new Audio("sounds/type.mp3");
const successSound = new Audio("sounds/success.mp3");
const errorSound = new Audio("sounds/error.mp3");
const swipeSound = new Audio("sounds/swipe.mp3");
const paperSound = new Audio("sounds/paper.mp3");
const blowSound = new Audio("sounds/blow.mp3");
const celebrationSound = new Audio("sounds/celebration.mp3");
const magicSound = new Audio("sounds/magic.mp3");
const heartSound = new Audio("sounds/heart.mp3");

[
clickSound,
typeSound,
successSound,
errorSound,
swipeSound,
paperSound,
blowSound,
celebrationSound,
magicSound,
heartSound
].forEach(sound=>{

    sound.volume=0.4;

});

// ==========================================
// SETTINGS
// ==========================================

const correctPIN = "1234";

const message =
"I made this little surprise only for you... ❤️";

const letterMessage = `Happy Birthday, My Best Friend ❤️

I don't know where to begin because there are so many things I want to say.

Thank you for always being there.

Every memory we've shared has become one of the best parts of my life.

I hope today brings you endless happiness, beautiful smiles, and unforgettable moments.

No matter where life takes us, I will always treasure our friendship.

Stay happy.
Stay healthy.
Keep smiling.

Happy Birthday once again! 🎂❤️`;

// ==========================================
// PHOTO DATA
// ==========================================

const photos=[

{
image:"images/gallery/photo1.png",
title:"ENTER THE TITLE",
caption:"enter the caption here"},

{
image:"images/gallery/photo2.png",
title:"ENTER THE TITLE",
caption:"enter the caption here"
},

{
image:"images/gallery/photo3.png",
title:"ENTER THE TITLE",
caption:"enter the caption here"
},

{
image:"images/gallery/photo4.png",
title:"ENTER THE TITLE",
caption:"enter the caption here"
},

{
image:"images/gallery/photo5.png",
title:"ENTER THE TITLE",
caption:"enter the caption here"
},

{
image:"images/gallery/photo6.png",
title:"ENTER THE TITLE",
caption:"enter the caption here"
},

{
image:"images/gallery/photo7.png",
title:"ENTER THE TITLE",
caption:"enter the caption here"
}

];

let currentPhoto=0;
// ==========================================
// GIFT CLICK
// ==========================================

giftBox.addEventListener("click",()=>{
    clickSound.currentTime = 0;
clickSound.play();
    giftBox.style.transform="scale(.8)";
    giftBox.style.opacity="0";

    setTimeout(()=>{

        giftBox.style.display="none";

        pinScreen.style.display="block";

        setTimeout(()=>{

            pinScreen.classList.add("show");

        },100);

    },300);

});

// ==========================================
// PIN
// ==========================================

unlockBtn.addEventListener("click",checkPin);

pinInput.addEventListener("keydown",(e)=>{

    if(e.key==="Enter"){

        checkPin();

        return;

    }

    if(e.key.length===1 || e.key==="Backspace"){

        typeSound.currentTime=0;

        typeSound.play();

    }

});

function checkPin(){

    if(pinInput.value===correctPIN){
        successSound.currentTime = 0;
successSound.play();
        pinScreen.style.display="none";

        welcomeScreen.style.display="block";

        typingText.innerHTML="";

        continueBtn.style.display="none";

        setTimeout(()=>{

            welcomeScreen.classList.add("show");

            typeWriter(message);

        },100);

    }

    else{
        errorSound.currentTime = 0;
errorSound.play();
        pinInput.classList.add("shake");

        setTimeout(()=>{

            pinInput.classList.remove("shake");

        },350);

        pinInput.value="";

        pinInput.focus();

    }

}

// ==========================================
// TYPEWRITER
// ==========================================

function typeWriter(text,index=0){

    if(index===0){

        typingText.innerHTML="";

    }

    if(index<text.length){

    typingText.innerHTML += text.charAt(index);

    if(index % 3 === 0){

        typeSound.currentTime = 0;
        typeSound.play();

    }

        setTimeout(()=>{

            typeWriter(text,index+1);

        },25);

    }

    else{

        continueBtn.style.display="inline-block";

    }

}

// ==========================================
// WELCOME
// ==========================================

continueBtn.addEventListener("click",()=>{

    welcomeScreen.style.display="none";

    galleryScreen.style.display="flex";

    currentPhoto=0;

    memoryContinueBtn.style.display="none";

    loadPhoto();

});

// ==========================================
// GALLERY
// ==========================================

function loadPhoto(){

    galleryImage.style.opacity=0;

    setTimeout(()=>{

        galleryImage.src=photos[currentPhoto].image;

        memoryTitle.innerText=photos[currentPhoto].title;

        photoCaption.innerText=photos[currentPhoto].caption;

        memoryDate.innerText="📅 "+photos[currentPhoto].date;

        memoryPlace.innerText="📍 "+photos[currentPhoto].place;

        if(currentPhoto===photos.length-1){

            memoryContinueBtn.style.display="none";

            setTimeout(()=>{

                memoryContinueBtn.style.display="inline-block";

                memoryContinueBtn.classList.add("showButton");

            },800);

        }

        else{

            memoryContinueBtn.style.display="none";

        }

        galleryImage.style.opacity=1;

    },120);

}

nextBtn.addEventListener("click",()=>{
    swipeSound.currentTime = 0;
swipeSound.play();
    currentPhoto++;

    if(currentPhoto>=photos.length){

        currentPhoto=0;

    }

    loadPhoto();

});

prevBtn.addEventListener("click",()=>{
    swipeSound.currentTime = 0;
swipeSound.play();
    currentPhoto--;

    if(currentPhoto<0){

        currentPhoto=photos.length-1;

    }

    loadPhoto();

});
// ==========================================
// LETTER
// ==========================================

memoryContinueBtn.addEventListener("click",()=>{

    homeScreen.style.display="none";

    letterScreen.style.display="flex";

});

// ==========================================
// OPEN LETTER
// ==========================================

openLetterBtn.addEventListener("click",()=>{
    paperSound.currentTime = 0;
paperSound.play();
    const envelopeFront=document.querySelector(".envelope-front");

    envelopeFront.classList.add("envelope-hide");

    setTimeout(()=>{

        envelopeFront.style.display="none";

        letterBox.style.display="block";

        setTimeout(()=>{

            letterBox.classList.add("show");

            letterText.innerHTML="";

            nextSurpriseBtn.style.display="none";

            typeLetter(letterMessage);

        },100);

    },600);

});

function typeLetter(text,index=0){

    if(index<text.length){

    letterText.innerHTML += text.charAt(index);

    if(index % 3 === 0){

        typeSound.currentTime = 0;
        typeSound.play();

    }
        setTimeout(()=>{

            typeLetter(text,index+1);

        },25);

    }

    else{

        nextSurpriseBtn.style.display="inline-block";

    }

}

// ==========================================
// GO TO CAKE
// ==========================================

nextSurpriseBtn.addEventListener("click",()=>{

    letterScreen.style.display="none";

    cakeScreen.style.display="flex";

    cakeScreen.style.pointerEvents="auto";

});
// ==========================================
// CAKE
// ==========================================

const flames = document.querySelectorAll(".flame");

blowBtn.addEventListener("click",()=>{
    blowSound.currentTime = 0;
blowSound.play();
    flames.forEach(flame=>{

        flame.classList.add("off");

    });

    blowBtn.innerText="🎉 Happy Birthday!";

    blowBtn.disabled=true;

    setTimeout(()=>{

        cakeScreen.style.display="none";

        finalScreen.style.display="flex";
        celebrationSound.currentTime = 0;
celebrationSound.play();
        createConfetti();

        // Final screen for 6 seconds
        setTimeout(()=>{

            finalScreen.style.display="none";

            // Show hug animation
            hugAnimationScreen.style.display="flex";

            // Show "I MISS YOU"
            setTimeout(()=>{

    thoughtBubble.classList.add("show");
    magicSound.currentTime = 0;
magicSound.play();
    typeThought();

   

},2500);
        },6000);

    },1500);

});
// ==========================================
// CONFETTI
// ==========================================

function createConfetti(){

    const container=document.getElementById("confettiContainer");

    if(!container) return;

    container.innerHTML="";

    const colors=[
        "#ff4f81",
        "#ffd700",
        "#00e5ff",
        "#7cff6b",
        "#ffffff",
        "#ff9800",
        "#9b59ff"
    ];

    for(let i=0;i<180;i++){

        const piece=document.createElement("div");

        piece.className="confetti";

        piece.style.left=Math.random()*100+"vw";

        piece.style.background=
        colors[Math.floor(Math.random()*colors.length)];

        piece.style.animationDelay=
        (Math.random()*2)+"s";

        piece.style.animationDuration=
        (3+Math.random()*3)+"s";

        container.appendChild(piece);

    }

}

// ==========================================
// THOUGHT BUBBLE TYPEWRITER
// ==========================================

const thoughtMessage="I MISS YOU🙃❤️";

function typeThought(index=0){

    if(index===0){

        thoughtBubble.innerHTML="";

    }

    if(index<thoughtMessage.length){

        thoughtBubble.innerHTML += thoughtMessage.charAt(index);

if(index % 2 === 0){

    typeSound.currentTime = 0;
    typeSound.play();

}

        setTimeout(()=>{

            typeThought(index+1);

        },90);

    }

}


// ==========================================
// THE END
// ==========================================

console.log("Birthday Surprise Loaded Successfully ❤️");
// ==========================================
// QUESTION SCREEN
// ==========================================



// NO button escapes
noBtn.addEventListener("mouseover", () => {

    const area = document.querySelector(".answerButtons");

    const maxX = area.clientWidth - noBtn.offsetWidth;
    const maxY = area.clientHeight - noBtn.offsetHeight;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";

});

// YES button
yesBtn.addEventListener("click",()=>{
    heartSound.currentTime = 0;
heartSound.play();
    questionScreen.innerHTML=`

        <h1 style="color:white;font-size:60px;">
            🥹❤️
        </h1>

        <h2 style="margin-top:20px;">
            I knew you'd say YES ❤️
        </h2>

        <p style="font-size:22px;margin-top:20px;">
            Thank you for always being my best friend.
            <br><br>
            Miss you so much 🤍
        </p>

    `;

});
// ==========================================
// HUG CONTINUE
// ==========================================
thoughtBubble.addEventListener("click",()=>{

    hugAnimationScreen.style.display="none";

    questionScreen.style.display="flex";

});