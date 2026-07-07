/* ==========================
   LOADER
========================== */

window.addEventListener("load", () => {

    const loader =
    document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";

        loader.style.visibility =
        "hidden";

    }, 1200);

});

/* ==========================
   AUDIO
========================== */

const hoverSound =
document.getElementById("hoverSound");

const clickSound =
document.getElementById("clickSound");

const closeSound =
document.getElementById("closeSound");

const toggleSound =
document.getElementById("toggleSound");

function playSound(sound){

    if(!sound) return;

    sound.currentTime = 0;

    sound.volume = 0.4;

    sound.play().catch(()=>{});

}

/* ==========================
   HOVER SOUND
========================== */

document
.querySelectorAll(
".portal-card,.social-card,.hero-btn,.quote-card,.gallery-grid img,.gwen-gallery img"
)
.forEach(item=>{

    item.addEventListener(
    "mouseenter",
    ()=>{

        playSound(
        hoverSound
        );

    });

});

/* ==========================
   CLICK SOUND
========================== */

document
.querySelectorAll(
".portal-card,.social-card,.hero-btn,.quote-card,.gallery-grid img,.gwen-gallery img"
)
.forEach(item=>{

    item.addEventListener(
    "click",
    ()=>{

        playSound(
        clickSound
        );

    });

});

/* ==========================
   THEME
========================== */

const themeBtn =
document.getElementById(
"themeToggle"
);

themeBtn.addEventListener(
"click",
()=>{

    document.body.classList.toggle(
    "light"
    );

    playSound(
    toggleSound
    );

    const icon =
    themeBtn.querySelector("i");

    if(
    document.body.classList.contains(
    "light"
    )
    ){

        icon.className =
        "fa-solid fa-sun";

    }

    else{

        icon.className =
        "fa-solid fa-moon";

    }

});
/* ==========================
   MODAL OPEN
========================== */

const triggerButtons =
document.querySelectorAll(
"[data-modal]"
);

triggerButtons.forEach(btn=>{

    btn.addEventListener(
    "click",
    ()=>{

        const target =
        btn.getAttribute(
        "data-modal"
        );

        const modal =
        document.getElementById(
        target
        );

        if(modal){

            modal.classList.add(
            "active"
            );

        }

    });

});

/* ==========================
   CLOSE MODAL
========================== */

document
.querySelectorAll(
".closeModal"
)
.forEach(btn=>{

    btn.addEventListener(
    "click",
    ()=>{

        playSound(
        closeSound
        );

        btn.closest(".modal")
        .classList.remove(
        "active"
        );

    });

});

/* ==========================
   CLICK OUTSIDE
========================== */

document
.querySelectorAll(".modal")
.forEach(modal=>{

    modal.addEventListener(
    "click",
    (e)=>{

        if(
        e.target === modal
        ){

            modal.classList.remove(
            "active"
            );

            playSound(
            closeSound
            );

        }

    });

});

/* ==========================
   ESC CLOSE
========================== */

document.addEventListener(
"keydown",
(e)=>{

    if(
    e.key === "Escape"
    ){

        document
        .querySelectorAll(
        ".modal.active"
        )
        .forEach(modal=>{

            modal.classList.remove(
            "active"
            );

        });

        playSound(
        closeSound
        );

    }

});

/* ==========================
   LIGHTBOX
========================== */

const lightbox =
document.getElementById(
"lightbox"
);

const lightboxImage =
document.getElementById(
"lightboxImage"
);

const lightboxClose =
document.getElementById(
"lightboxClose"
);

document
.querySelectorAll(
".gallery-grid img,.gwen-gallery img"
)
.forEach(img=>{

    img.addEventListener(
    "click",
    ()=>{

        lightboxImage.src =
        img.src;

        lightbox.classList.add(
        "active"
        );

    });

});

lightboxClose.addEventListener(
"click",
()=>{

    lightbox.classList.remove(
    "active"
    );

    playSound(
    closeSound
    );

});

lightbox.addEventListener(
"click",
(e)=>{

    if(
    e.target === lightbox
    ){

        lightbox.classList.remove(
        "active"
        );

        playSound(
        closeSound
        );

    }

});

/* ==========================
   CURSOR GLOW
========================== */

const glow =
document.querySelector(
".cursor-glow"
);

document.addEventListener(
"mousemove",
(e)=>{

    glow.style.left =
    e.clientX + "px";

    glow.style.top =
    e.clientY + "px";

});

/* ==========================
   REVEAL ANIMATION
========================== */

const observer =
new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add(
"show"
);

}

});

},
{
threshold:.15
}

);

document
.querySelectorAll(
".profile-card,.portal-card,.social-card"
)
.forEach(el=>{

    el.classList.add(
    "hidden"
    );

    observer.observe(
    el
    );

});

/* ==========================
   PARTICLES
========================== */

const particles =
document.getElementById(
"particles"
);

function createParticle(){

    const particle =
    document.createElement(
    "span"
    );

    particle.classList.add(
    "particle"
    );

    const size =
    Math.random() * 8 + 2;

    particle.style.width =
    size + "px";

    particle.style.height =
    size + "px";

    particle.style.left =
    Math.random() * 100 + "%";

    particle.style.animationDuration =
    Math.random() * 10 + 8 + "s";

    particle.style.opacity =
    Math.random();

    particles.appendChild(
    particle
    );

    setTimeout(()=>{

        particle.remove();

    },15000);

}

setInterval(
createParticle,
350
);

/* ==========================
   PARALLAX HERO
========================== */

const heroImage =
document.querySelector(
".hero-image"
);

window.addEventListener(
"scroll",
()=>{

    const scroll =
    window.pageYOffset;

    if(heroImage){

        heroImage.style.transform =
        `scale(1.08) translateY(${scroll * 0.15}px)`;

    }

});

/* ==========================
   NAVBAR BG
========================== */

const navbar =
document.querySelector(
".navbar"
);

window.addEventListener(
"scroll",
()=>{

    if(
    window.scrollY > 50
    ){

        navbar.style.background =
        "rgba(7,11,20,.75)";

    }

    else{

        navbar.style.background =
        "rgba(7,11,20,.35)";

    }

});

/* ==========================
   SMOOTH BUTTON SCROLL
========================== */

document
.querySelectorAll(
'nav a'
)
.forEach(anchor=>{

    anchor.addEventListener(
    "click",
    function(e){

        e.preventDefault();

        const target =
        document.querySelector(
        this.getAttribute(
        "href"
        )
        );

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});