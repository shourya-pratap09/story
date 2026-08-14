const beginButton = document.getElementById("beginBtn");
const storyLoader = document.getElementById("storyLoader");
const storyLoaderFill = document.getElementById("storyLoaderFill");
const storyLoaderText = document.getElementById("storyLoaderText");

const hero = document.querySelector(".hero");
const story = document.getElementById("story");
const timeline = document.getElementById("timeline");
const timelineBtn = document.getElementById("timelineBtn");

const gallery = document.getElementById("gallery");

const chapterTitle = document.getElementById("chapterTitle");
const pageTitle = document.getElementById("pageTitle");
const storyText = document.getElementById("storyText");
const nextBtn = document.getElementById("nextBtn");
const pageNumber = document.getElementById("pageNumber");

const letter = document.getElementById("letter");
const letterBtn = document.getElementById("letterBtn");
const letterText = document.getElementById("letterText");

const nextLetterBtn = document.getElementById("nextLetterBtn");
const prevLetterBtn = document.getElementById("prevLetterBtn");
const skipBtn = document.getElementById("skipBtn");

let typing;
let isTyping = false;
const letterPage = document.getElementById("letterPage");


let currentLetter = 0;

const proposal = document.getElementById("proposal");
const endingBtn = document.getElementById("endingBtn");

const ending = document.getElementById("ending");

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
const loveStorySong = document.getElementById("loveStorySong");


const pages = [


{
    chapter: "CHAPTER I",

    title: "The Beginning",

    text: `
    Once, two ordinary people crossed paths.

    <br><br>

    Neither of them knew that one conversation,
    one smile,
    and one little "hello"
    would quietly become the beginning of something
    they would never want to forget.
    `
},

{
    chapter: "CHAPTER II",

    title: "Then Came You",

    text: `
    And somehow...

    <br><br>

    without realizing it,

    my ordinary days slowly started becoming memories worth keeping.

    <br><br>

    Not because life became perfect,

    but because you became a part of it.
    `
},

{
    chapter: "CHAPTER III",

    title: "Us",

    text: `
    One year.

    <br><br>

    365 days.

    <br><br>

    Thousands of conversations.

    Endless smiles.

    A million little moments.

    <br><br>

    And somehow...

    we're still falling for each other.
    `
}

];

let currentPage = 0;

beginButton.addEventListener("click", () => {

    loveStorySong.currentTime = 0;
    loveStorySong.play();

    hero.style.display = "none";

    storyLoader.classList.remove("hidden");

    let progress = 0;

    storyLoaderFill.style.width = "0%";
    storyLoaderText.textContent = "Just a moment...";

    const loader = setInterval(() => {

        progress++;

        storyLoaderFill.style.width = progress + "%";

        if (progress === 25) {
            storyLoaderText.textContent =
                "Revisiting our beginning...";
        }

        if (progress === 50) {
            storyLoaderText.textContent =
                "Remembering every little moment...";
        }
        
        if (progress === 62) {
    storyLoaderText.textContent =
        "Holding onto every little memory... ❤️";
        }

        if (progress === 75) {
            storyLoaderText.textContent =
                "Our story is waiting...";
        }

        if (progress >= 100) {

            clearInterval(loader);

            storyLoaderText.textContent =
                "Chapter I awaits...";

            setTimeout(() => {

                storyLoader.classList.add("hidden");

                story.classList.remove("hidden");

                story.classList.remove("cinematic-arrival");

                void story.offsetWidth;

            story.classList.add("cinematic-arrival");

            }, 1000);
        }

    }, 160);

});


nextBtn.addEventListener("click", () => {

    const page = document.querySelector(".book-page");

    page.classList.add("page-change");

    setTimeout(() => {

        currentPage++;

if(currentPage >= pages.length){

    story.classList.add("hidden");

    const memoryTransition =
        document.getElementById("memoryTransition");

    const transitionText =
        document.getElementById("memoryTransitionText");

    memoryTransition.classList.remove("hidden");

    const messages = [
    "Some stories are meant to be remembered... ❤️",
    "365 days. Countless little moments. 🫶🏻",
    "Every laugh, every fight, every little memory...",
    "And somehow... every memory still leads back to you. ❤️",
    "Now, let's look at the moments words couldn't capture... 📸"
];

    let messageIndex = 0;

    transitionText.textContent =
        messages[messageIndex];

    const messageTimer = setInterval(() => {

        messageIndex++;

        if(messageIndex >= messages.length){

            clearInterval(messageTimer);

            setTimeout(() => {

                memoryTransition.classList.add("hidden");

const gallery = document.getElementById("gallery");

gallery.classList.remove("hidden");

gallery.classList.remove("gallery-arrival");

void gallery.offsetWidth;

gallery.classList.add("gallery-arrival");


// ================= LOVE STORY SONG FADE OUT =================

if (loveStorySong && !loveStorySong.paused) {

    const startingVolume = loveStorySong.volume;
    const fadeDuration = 7000;
    const fadeStep = 50;

    const volumeStep =
        startingVolume / (fadeDuration / fadeStep);

    const fadeOut = setInterval(() => {

        if (loveStorySong.volume > volumeStep) {

            loveStorySong.volume -= volumeStep;

        } else {

            loveStorySong.volume = 0;

            loveStorySong.pause();
            loveStorySong.currentTime = 0;

            loveStorySong.volume = startingVolume;

            clearInterval(fadeOut);

        }

    }, fadeStep);

}

            }, 1200);

            return;
        }

        transitionText.style.animation = "none";

        void transitionText.offsetWidth;

        transitionText.style.animation =
            "memoryTransitionTextIn 1.2s ease forwards";

        transitionText.textContent =
            messages[messageIndex];

    }, 6000);

    return;
}

const page = document.querySelector(".book-page");

page.classList.remove(
    "chapter-two-transition",
    "chapter-three-transition"
);

if (currentPage === 1) {

    page.classList.add("chapter-two-transition");

}

if (currentPage === 2) {

    page.classList.add("chapter-three-transition");

}

        chapterTitle.innerHTML = pages[currentPage].chapter;

        pageTitle.innerHTML = pages[currentPage].title;

        storyText.innerHTML = pages[currentPage].text;

        pageNumber.innerHTML = `Page ${currentPage + 1} / ${pages.length}`;

    },300);

    setTimeout(() => {

        page.classList.remove("page-change");

    },700);

});


const photos = document.querySelectorAll(".photo");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.getElementById("closeLightbox");

photos.forEach(photo => {

    photo.addEventListener("click", () => {

        lightbox.classList.remove("hidden");

        lightboxImage.src = photo.src;

    });

});

closeLightbox.addEventListener("click", () => {

    lightbox.classList.add("hidden");

});

lightbox.addEventListener("click", (e) => {

    if(e.target === lightbox){

        lightbox.classList.add("hidden");

    }

});

timelineBtn.addEventListener("click",()=>{

    if(music.paused){

        music.play();

        musicBtn.innerHTML = "⏸ Pause Music";

    }
    
    gallery.classList.add("hidden");

    const loading = document.getElementById("loadingScreen");

    const fill = document.getElementById("loadingFill");

    loading.classList.remove("hidden");

    let progress = 0;

    const load = setInterval(()=>{

        progress++;

        fill.style.width = progress + "%";

        if(progress >= 100){

            clearInterval(load);

            loading.classList.add("hidden");

            timeline.classList.remove("hidden");

        }

    },25);

});


// ================= LETTER LOADER + PASSWORD SETUP =================

const heartLoader = document.getElementById("heartLoader");
const heartProgress = document.getElementById("heartProgress");
const loadingPercent = document.getElementById("loadingPercent");
const heart = document.querySelector(".heart");

const passwordScreen = document.getElementById("passwordScreen");
const numberButtons = document.querySelectorAll(".number-btn[data-number]");
const passwordEnter = document.getElementById("passwordEnter");
const clearPassword = document.getElementById("clearPassword");
const passwordMessage = document.getElementById("passwordMessage");

const passwordDots = [
    document.getElementById("dot1"),
    document.getElementById("dot2"),
    document.getElementById("dot3"),
    document.getElementById("dot4")
];

let enteredPassword = "";
let wrongAttempts = 0;

const correctPassword = "0915";

const passwordTeases = [
    "Areee itna bhi mushkil nahi tha 😭",
    "Veduu ko tumse better password yaad hai 👀",
    "Nice try... but nope 😭",
    "Hmmmm... thoda aur socho genius 🤨",
    "Wrong againnn 😭❤️",
    "Okay okay, ab seriously try karo 😂",
    "Password bhi bhool gaye? Disappointing 👀",
    "Last chance... maybe? 😌"
];


// ================= READ MY LETTER =================



letterBtn.addEventListener("click", () => {

    currentLetter = 0;

    timeline.classList.add("hidden");

    if(!heartLoader || !heartProgress || !loadingPercent || !heart){

    console.error("Heart loader elements missing!");

    return;

}

heartLoader.classList.remove("hidden");


    if(music && music.paused){

        music.play();

        if(musicBtn){
            musicBtn.innerHTML = "⏸ Pause Music";
        }

    }

    

    let progress = 0;

    heartProgress.style.width = "0%";
    loadingPercent.textContent = "0%";

    heart.style.setProperty("--heart-fill", "0%");

    heart.classList.remove("heart-beating");


    const loading = setInterval(() => {

        progress++;

        heartProgress.style.width =
            progress + "%";

        loadingPercent.textContent =
            progress + "%";


        // Heart fills from 0 → 100% by 50% progress

        if(progress <= 50){

            const fill =
                (progress * 2) + "%";

            heart.style.setProperty(
                "--heart-fill",
                fill
            );

        }


        // Heart starts beating at 50%

        if(progress === 50){

            heart.classList.add(
                "heart-beating"
            );

        }


        // Finish loading

        if(progress >= 100){

            clearInterval(loading);

            setTimeout(() => {

    heartLoader.classList.add("hidden");

    passwordScreen.classList.remove("hidden");

    passwordScreen.style.display = "flex";

    console.log("HEART LOADER:", heartLoader);
    console.log("PASSWORD SCREEN:", passwordScreen);

}, 1000);

        }

    }, 45);

});

const timelineItems = document.querySelectorAll(".timeline-item");

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:0.2
});

timelineItems.forEach(item=>{

    observer.observe(item);

});




const letters = [

`HAPPY ONE YEAR

Dear Veduu,

Happy One Year, babeee. ❤️🫂
Can you believe it? It's already been a whole year.
365 days... 12 months... Thousands of conversations... Countless smiles... A few tears... Some fights... Even more patch-ups... And an endless number of memories that somehow became my favorite place to revisit.
When I started making this little website, I didn't want it to be just another anniversary gift. I wanted it to feel like a journey... our journey. Every page you're about to read holds a small piece of what this one year has meant to me.
There are so many things I still can't put into words, but today I wanted to try. So, as you keep reading, know that every sentence comes straight from my heart.
And before anything else...
Happy One Year, my girl. ❤️
`,

`ABOUT YOUU
Babeee,
Sach kahu na... mujhe aaj tak samajh nahi aaya ki tune aisa kya kiya tha ki dheere dheere tu meri aadat ban toh gyi hi haii and abhi tohh aurr pyarr aata hai mujhe tere pee gotuudaa 😘
Pehle sirf baatein hoti thi... Phir un baaton ka intezaar hone laga... Aur aaj haal yeh hai ki ek pal tere binaa suna suna sa lagta hai likee jabh bhi low feel hota hai sirf tu Nazar aati hai mujhee jaann ❤️ 
Teri smile, tera gussa, teri overthinking, tera mujhe daantna, mera ANNOY krna, aur phir khud hi mana lena... sab kuch itna normal even more cute and lovable lagne laga hai ki ab inke bina din adhoora sa lagta haiii sachmaiii daily naye naye tarike se lovee uffff 😚 
(Likee mai tumhe chidaau ya mai gusaa kru toh tum nahi mana paate ho fir mujhe mana na padhta hai 🙃 butt pyaari toh hai tuu likee pyaar bhi toh mai kar rha hun ofccc hogi hi 😏😌)
Because maine tumhe perfect jo bana diyaaaaa mere liyeeee 🤭😋🥰 that's whyyy ....
Mujhe bas tu chahiye thi and tu chaiye hai tu chaiye rahegi ykkk mera nasha ho tummm jo mujhe heal krta ai jiske paas m comfortable hun jo yu hai ki mai describe nhi kr paa rha hunn 😚❤️‍🩹🫂
Aur woh mujhe mil gayi. ❤️`,

`USS

Cutieee❤️‍🩹
If someone ever asked me what this one year looked like...
I'd simply say...
It looked like us.
Like if someone ever ask me about how to find true love or yu ki how to do true love then simply i says tru love is made when both do there best and find each other even after every scare from each other hurting each other they only want each other and develops dheere dheere 🙃😚👉🏻 👈🏻
  then it is true love means tum ek dusre ko bahar se nhi infact andar se bhi jaante ho tum uske saare scars accept krte ho uss person ki galtiya accept krte ho yaa fir uss person ke loving nature jabh nhi hota ai ya uska bura time kinda tabh bhi usse choose krte ho toh woh true love hota hai and isko mai kisi ko explain nhi kr skta.

 cause it's  between you and me infact your and mine heart only jo connection tujhe mujhe pta hai but nhi bhi pta hai jo hume strong rkhta hai babee 🥹 🫶🏻 🫂 
Like
Two imperfect people trying to build something real.
We laughed together. We argued together. We annoyed each other. We made each other smile. Sometimes we misunderstood each other. Sometimes we understood each other without saying a single word.
Every little moment slowly became another page in our story.
I genuinely believe that relationships aren't about never fighting.
They're about never giving up on each other.
And if I had to relive this entire year...
I'd still choose every single memory with you.`,

`OUR COMPLEX DAYS

Life was never perfect.
Neither were we.
There were days when we were upset with each other.
Days when silence hurt more than words.
Days when both of us probably thought, "Why is this becoming so difficult?"
But every single time...
We somehow found our way back.
Maybe that's what makes love beautiful.
Not the days when everything is easy...
But the days when things become difficult and two people still decide to stay.
Like those 3 months but in short I'd say we did it !!!
Thankyou for choosing us even on the difficult days 🌎💕
`,

`THANK YOU 

Ek simple sa "Thank You" shayad kabhi enough nahi hoga🙃
Par fir bhi...
Thank you.
Mere boring din interesting banane ke liye.
Meri random bakwaas sunne ke liye.
Mere stupidity ko accept krne ke liye (krni hi padhegi 😌)
Mujhe samajhne ki koshish karne ke liye.
Aur sabse zyada...
Un dino me bhi mere saath rehne ke liye jab main khud ko bhi samajh nahi paata tha.
Ho sakta hai main perfect na raha hoon.
Ho sakta hai maine galtiyan bhi ki ho.
Lekin ek cheez kabhi fake nahi thi...
Meri feelingsssss...🫶🏻💕💓❤️‍🩹`,

`PROMISE

Before you press Continue...
I just want to leave you with something.
Maybe love was never meant to be loud.
Maybe it was always meant to be quiet...
A thousand small choices made every single day for the same person.
I've always loved this thought...💓
"I think we ought to read only the kind of books that wound and stab us. If a book doesn't wake us up like a blow to the head, what are we reading it for?" Samaj sako toh samaj lo 😚
And maybe love is a little like that too.
The right kind of love doesn't just make us happy...
It changes us.
It teaches us.
It humbles us.
It makes us grow into someone better than we were yesterday.
You did that for me.
Since you came into my life...
Home has never been just a place.
Somehow...
It became a person.
You ❤️
So here's my promise...
As long as life allows me...
I'll keep choosing you.
On the easy days.
On the difficult days.
On the days we agree.
And even on the days we don't.
I'll celebrate your victories.
Stand beside you when life gets hard.
Remind you how amazing you are whenever you forget.
And I'll always pray that no matter where life takes us...
We never stop finding our way back to each other.
Because if you ask me what forever means...
It isn't a date.
It isn't a word.
It's simply waking up every day...
And choosing you...
Again.
And again.
And again.
Now...
There's just one last thing left for me to ask you... ❤️`

];

function startLetter(){

    clearInterval(typing);

    letterText.textContent = "";

    letterPage.innerHTML = `Page ${currentLetter + 1} / ${letters.length}`;

    if(currentLetter === 0){
        prevLetterBtn.style.visibility = "hidden";
    }else{
        prevLetterBtn.style.visibility = "visible";
    }

    nextLetterBtn.style.display = "none";
    skipBtn.style.display = "inline-block";

    const chars = Array.from(letters[currentLetter]);

    let i = 0;

    isTyping = true;

    typing = setInterval(()=>{

        if(i >= chars.length){

            clearInterval(typing);

            isTyping = false;

            skipBtn.style.display = "none";

            nextLetterBtn.style.display = "inline-block";

            return;

        }

        letterText.textContent += chars[i];

        i++;

    },20);

}


nextLetterBtn.addEventListener("click",()=>{

    currentLetter++;

    if(currentLetter >= letters.length){

        letter.classList.add("hidden");

        proposal.classList.remove("hidden");
proposal.style.display = "flex";

setTimeout(() => {
    proposal.classList.add("proposal-show");
}, 50);

        return;

    }

    startLetter();

});


prevLetterBtn.addEventListener("click",()=>{

    if(currentLetter > 0){

        currentLetter--;

        startLetter();

    }

});

skipBtn.addEventListener("click",()=>{

    if(!isTyping) return;

    clearInterval(typing);

    letterText.textContent = letters[currentLetter];

    isTyping = false;

    skipBtn.style.display = "none";

    nextLetterBtn.style.display = "inline-block";

});


endingBtn.addEventListener("click", () => {

    proposal.classList.add("hidden");

    ending.classList.remove("hidden");


    // ================= OUR SONG FADE OUT =================

    if (music && !music.paused) {

        const startingVolume = music.volume;
        const fadeDuration = 7000;
        const fadeStep = 50;

        const volumeStep =
            startingVolume / (fadeDuration / fadeStep);

        const fadeOut = setInterval(() => {

            if (music.volume > volumeStep) {

                music.volume -= volumeStep;

            } else {

                music.volume = 0;

                music.pause();
                music.currentTime = 0;

                music.volume = startingVolume;

                clearInterval(fadeOut);

            }

        }, fadeStep);

    }

});

musicBtn.addEventListener("click", () => {

    if (music.paused) {

        music.play();

        musicBtn.innerHTML = "⏸ Pause Music";

    } else {

        music.pause();

        musicBtn.innerHTML = "🎵 Play Our Song";

    }

});


// ================= PASSWORD SYSTEM =================

function updatePasswordDots(){

    passwordDots.forEach((dot, index) => {

        if(index < enteredPassword.length){

            dot.classList.add("filled");

        }else{

            dot.classList.remove("filled");

        }

    });

}


// ================= NUMBER BUTTONS =================

numberButtons.forEach(button => {

    button.addEventListener("click", () => {

        if(enteredPassword.length >= 4){
            return;
        }

        enteredPassword +=
            button.dataset.number;

        updatePasswordDots();

        passwordMessage.textContent =
            "Enter the secret code";

    });

});


// ================= CLEAR =================

clearPassword.addEventListener("click", () => {

    enteredPassword = "";

    updatePasswordDots();

    passwordMessage.textContent =
        "Enter the secret code";

});


// ================= ENTER =================

passwordEnter.addEventListener("click", () => {

    if(enteredPassword.length !== 4){

        passwordMessage.textContent =
            "Four digits, detective 👀";

        return;

    }


    // CORRECT PASSWORD

    if(enteredPassword === correctPassword){

        passwordMessage.textContent =
            "Okay... you remembered. ❤️";

        passwordScreen.classList.add(
            "password-unlock"
        );


        setTimeout(() => {

            passwordScreen.classList.add(
                "hidden"
            );

            letter.classList.remove(
                "hidden"
            );

            currentLetter = 0;

            startLetter();

        }, 1000);

        return;

    }


    // WRONG PASSWORD

    wrongAttempts++;

    const teaseIndex = Math.min(
        wrongAttempts - 1,
        passwordTeases.length - 1
    );

    passwordMessage.textContent =
        passwordTeases[teaseIndex];


    const box =
        passwordScreen.querySelector(
            ".password-box"
        );

    box.classList.remove(
        "password-shake"
    );

    void box.offsetWidth;

    box.classList.add(
        "password-shake"
    );


    enteredPassword = "";

    updatePasswordDots();

});