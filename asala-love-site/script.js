const C = SITE_CONFIG;

const $ = (id) => document.getElementById(id);

let slideIndex = 0;
let typingTimer = null;
let activeVideo = null;


// =====================================================
// تجهيز الموقع
// =====================================================

function setup() {

  $("personName").textContent = `${C.personName} ❤️`;

  $("floatingName").textContent = C.personName;

  $("profileImage").src = C.profileImage;

  $("musicImage").src = C.profileImage;

  $("lockTitle").textContent = C.lockTitle;

  $("lockSubtitle").textContent = C.lockSubtitle;

  $("birthDate").textContent = C.birthDate;

  $("loveDate").textContent = C.firstLoveDate;

  $("relationshipDate").textContent = C.relationshipDate;

  $("musicTitle").textContent = C.audioTitle;

  $("footerText").textContent = C.footerText;

  $("audio").src = C.audioFile;

  $("slideCounter").textContent =
    `1 / ${C.slides.length}`;
}


// =====================================================
// فتح الموقع
// =====================================================

function unlock() {

  const enteredPassword =
    $("passwordInput").value.trim();


  if (enteredPassword !== C.password) {

    $("wrongPassword").textContent =
      "الباسورد مش صح 😅";

    $("passwordInput").classList.add("shake");

    setTimeout(() => {

      $("passwordInput").classList.remove("shake");

    }, 450);

    return;
  }


  $("wrongPassword").textContent = "";


  // تشغيل الأغنية بسبب ضغطة المستخدم
  const audio = $("audio");

  audio.volume = 0.72;

  audio.play().catch(() => {});


  $("lockScreen").classList.add("unlocking");


  setTimeout(() => {

    // إخفاء شاشة الباسورد فعليًا
    $("lockScreen").hidden = true;

    // إخفاء القلوب
    $("hearts").classList.add("hearts-hidden");

    // إظهار القصة
    $("storyScreen").hidden = false;

    $("storyScreen").classList.add("show");


    // الرجوع لأول الصفحة
    window.scrollTo(0, 0);


    // أول سلايد
    renderSlide(0);

  }, 400);
}


// =====================================================
// أحداث الباسورد
// =====================================================

$("unlockBtn").addEventListener(
  "click",
  unlock
);


$("passwordInput").addEventListener(
  "keydown",
  (event) => {

    if (event.key === "Enter") {

      unlock();

    }

  }
);


// =====================================================
// عرض السلايد
// =====================================================

function renderSlide(index) {

  slideIndex = index;

  const slide = C.slides[index];


  clearMedia();


  $("slideCounter").textContent =
    `${index + 1} / ${C.slides.length}`;


  $("nextBtn").hidden = true;

  $("nextBtn").textContent = "Next ❤️";


  $("infoCard").hidden =
    !slide.showInfo;


  $("counterCard").hidden =
    !slide.showCounter;


  // عرض صورة / فيديو السلايد
  renderMedia(slide.media);


  // كتابة الكلام
  typeText(
    slide.text,
    () => {

      $("nextBtn").hidden = false;

    }
  );


  // التأكد أن بداية السلايد ظاهرة
  setTimeout(() => {

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant"
    });

  }, 20);
}


// =====================================================
// الكتابة حرف حرف
// =====================================================

function typeText(text, done) {

  clearInterval(typingTimer);

  const box = $("storyText");

  box.textContent = "";

  let i = 0;


  typingTimer = setInterval(() => {

    box.textContent += text.charAt(i);

    i++;


    if (i >= text.length) {

      clearInterval(typingTimer);

      typingTimer = null;

      done();

    }

  }, C.typingSpeed);
}


// =====================================================
// عرض Media واحدة فقط
// =====================================================

function renderMedia(media) {

  const layer = $("mediaLayer");

  layer.innerHTML = "";

  activeVideo = null;


  if (!media) {

    layer.innerHTML =
      `<div class="no-media">❤️</div>`;

    return;
  }


  let element;


  // فيديو
  if (media.type === "video") {

    element =
      document.createElement("video");

    element.src = media.src;

    element.autoplay = true;

    element.muted = true;

    element.loop = true;

    element.playsInline = true;

    element.setAttribute(
      "playsinline",
      ""
    );

    element.setAttribute(
      "webkit-playsinline",
      ""
    );

    activeVideo = element;

  }


  // صورة
  else {

    element =
      document.createElement("img");

    element.src = media.src;

    element.alt = C.personName;

    element.loading = "eager";

  }


  element.className = "media-item";


  element.onerror = () => {

    console.error(
      "تعذر تحميل الملف:",
      media.src
    );

  };


  layer.appendChild(element);


  requestAnimationFrame(() => {

    element.classList.add("active");

  });


  // تشغيل الفيديو
  if (media.type === "video") {

    element.play().catch(() => {});

  }
}


// =====================================================
// تنظيف Media
// =====================================================

function clearMedia() {

  if (activeVideo) {

    activeVideo.pause();

    activeVideo.removeAttribute("src");

    activeVideo.load();

    activeVideo = null;

  }


  $("mediaLayer").innerHTML = "";
}


// =====================================================
// زر Next
// =====================================================

$("nextBtn").addEventListener(
  "click",
  () => {

    if (
      slideIndex <
      C.slides.length - 1
    ) {

      renderSlide(slideIndex + 1);

    }

    else {

      $("nextBtn").textContent =
        "من الاول ❤️";

      renderSlide(0);

    }

  }
);


// =====================================================
// عداد العلاقة
// =====================================================

function updateCounter() {

  const startDate =
    new Date(
      2026,
      6,
      20,
      0,
      0,
      0
    );


  let diff =
    Math.max(
      0,
      Date.now() - startDate.getTime()
    );


  const days =
    Math.floor(
      diff / 86400000
    );


  diff %= 86400000;


  const hours =
    Math.floor(
      diff / 3600000
    );


  diff %= 3600000;


  const minutes =
    Math.floor(
      diff / 60000
    );


  const seconds =
    Math.floor(
      (diff % 60000) / 1000
    );


  $("days").textContent = days;

  $("hours").textContent = hours;

  $("minutes").textContent = minutes;

  $("seconds").textContent = seconds;
}


// =====================================================
// مشغل الأغنية
// =====================================================

const audio = $("audio");


$("playBtn").addEventListener(
  "click",
  () => {

    if (audio.paused) {

      audio.play().catch(() => {});

    }

    else {

      audio.pause();

    }

  }
);


audio.addEventListener(
  "play",
  () => {

    $("playBtn").textContent = "❚❚";

  }
);


audio.addEventListener(
  "pause",
  () => {

    $("playBtn").textContent = "▶";

  }
);


audio.addEventListener(
  "timeupdate",
  () => {

    if (!audio.duration) return;


    const percentage =
      (
        audio.currentTime /
        audio.duration
      ) * 100;


    $("progress").style.width =
      `${percentage}%`;


    $("currentTime").textContent =
      formatTime(
        audio.currentTime
      );

  }
);


audio.addEventListener(
  "loadedmetadata",
  () => {

    $("duration").textContent =
      formatTime(audio.duration);

  }
);


function formatTime(seconds) {

  if (
    !Number.isFinite(seconds)
  ) {

    return "0:00";

  }


  const minutes =
    Math.floor(seconds / 60);


  const secs =
    Math.floor(seconds % 60);


  return `${minutes}:${String(secs).padStart(2, "0")}`;
}


// =====================================================
// القلوب
// =====================================================

function hearts() {

  const box = $("hearts");

  const icons = [
    "❤️",
    "💗",
    "💕",
    "💖",
    "💘"
  ];


  for (
    let i = 0;
    i < 28;
    i++
  ) {

    const heart =
      document.createElement("span");


    heart.textContent =
      icons[
        Math.floor(
          Math.random() *
          icons.length
        )
      ];


    heart.style.left =
      `${Math.random() * 100}%`;


    heart.style.top =
      `${Math.random() * 100}%`;


    heart.style.fontSize =
      `${13 + Math.random() * 25}px`;


    heart.style.animationDelay =
      `${Math.random() * 6}s`;


    box.appendChild(heart);

  }
}


// =====================================================
// تشغيل الموقع
// =====================================================

setup();

hearts();

updateCounter();

setInterval(
  updateCounter,
  1000
);