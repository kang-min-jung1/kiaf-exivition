$(function () {
  /**헤더**/
  gsap.to("header", {
    background: "rgba(0, 0, 0, 0.3)",
    backdropFilter: "blur(10px)",
    scrollTrigger: {
      trigger: "body",
      start: "top top",
      end: "100px",
      scrub: true,
    },
  });
  $(".hamburger").click(function () {
    $(this).toggleClass("active"); // 버튼 X로 변환
    $("header nav").toggleClass("active"); // 메뉴 슬라이드 등장

    // 메뉴 열렸을 때 스크롤 막기 (선택사항)
    if ($("header nav").hasClass("active")) {
      $("body").css("overflow", "hidden");
    } else {
      $("body").css("overflow", "auto");
    }
  });

  // 메뉴 링크 클릭 시 메뉴 닫기 (이동 편의성)
  $("header nav ul li a").click(function () {
    $(".hamburger").removeClass("active");
    $("header nav").removeClass("active");
    $("body").css("overflow", "auto");
  });
  /* ============================================
      1. VISUAL 슬라이더
  ============================================ */
  let currentSlide = 0;
  const slides = document.querySelectorAll(".visual ul li");
  const totalSlides = slides.length;
  const currentPageEl = document.querySelector(".current-page");
  const totalPageEl = document.querySelector(".total-page");
  let autoSlideInterval;

  // 초기 설정
  if (slides.length > 0) {
    slides[0].classList.add("active");
    currentPageEl.textContent = "01";
    totalPageEl.textContent = String(totalSlides).padStart(2, "0");
  }

  // 슬라이드 변경 함수
  function goToSlide(index) {
    if (index < 0 || index >= totalSlides) return;

    slides[currentSlide].classList.remove("active");
    slides[currentSlide].classList.add("prev");

    currentSlide = index;
    slides[currentSlide].classList.remove("prev");
    slides[currentSlide].classList.add("active");

    currentPageEl.textContent = String(currentSlide + 1).padStart(2, "0");

    setTimeout(() => {
      slides.forEach((slide, i) => {
        if (i !== currentSlide) slide.classList.remove("prev");
      });
    }, 500);
  }

  function nextSlide() {
    const next = (currentSlide + 1) % totalSlides;
    goToSlide(next);
  }

  function startAutoSlide() {
    autoSlideInterval = setInterval(nextSlide, 4000);
  }

  startAutoSlide();

  $(".visual").hover(
    () => clearInterval(autoSlideInterval),
    () => startAutoSlide()
  );

  /* ============================================
      2. EXHIBITION 자동 슬라이더
  ============================================ */
  const track = $(".carousel-track");
  const cardWidth = 350;
  const gap = 32;
  const moveDistance = cardWidth + gap;
  let currentPosition = 0;

  // 카드 복제 (널널하게 3세트)
  const originalCards = $(".exhibition-card");
  for (let i = 0; i < 3; i++) {
    originalCards.clone().appendTo(track);
  }

  const autoSlide = () => {
    currentPosition -= moveDistance;

    track.css({
      transition: "transform 0.6s ease",
      transform: `translateX(${currentPosition}px)`,
    });

    const totalCards = $(".exhibition-card").length;
    const totalWidth = totalCards * moveDistance;

    if (Math.abs(currentPosition) >= totalWidth / 2) {
      setTimeout(() => {
        track.css("transition", "none");
        currentPosition = 0;
        track.css("transform", `translateX(0px)`);
      }, 600);
    }
  };

  let slideInterval = setInterval(autoSlide, 2000);

  $(".carousel-container").hover(
    () => clearInterval(slideInterval),
    () => (slideInterval = setInterval(autoSlide, 2000))
  );

  /* ============================================
   3. 카드 3D 마우스 기울기 효과 (이미지만)
============================================ */
  $(".exhibition-card").on("mousemove", function (e) {
    const img = this.querySelector(".cardimg");
    const rect = this.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const maxDeg = 10; // 더 강한 각도 원하니까 25로!

    const rotateY = (x / rect.width - 0.5) * (maxDeg * 1.5);
    const rotateX = -(y / rect.height - 0.5) * (maxDeg * 1.5);

    img.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.1)`;
  });

  $(".exhibition-card").on("mouseleave", function () {
    const img = this.querySelector(".cardimg");
    img.style.transform = "none";
  });

  /*프로그램 슬라이드*/
  let stop;
  start();

  function start() {
    stop = setInterval(function () {
      $(".rightimg ul").animate({ "margin-left": "-100%" }, function () {
        $(".rightimg ul li:first-child").appendTo(".rightimg ul");
        $(".rightimg ul").css({ "margin-left": "0px" });
      });
    }, 3000);
  }

  $(".button2 i:first").on("click", function () {
    clearInterval(stop);
    $(".rightimg ul").animate({ "margin-left": "-100%" }, function () {
      $(".rightimg ul li:first-child").appendTo(".rightimg ul");
      $(".rightimg ul").css({ "margin-left": "0px" });
      start();
    });
  });

  $(".button2 i:last").on("click", function () {
    clearInterval(stop);
    $(".rightimg ul li:last-child").prependTo(".rightimg ul");
    $(".rightimg ul").css({ "margin-left": "-100%" });
    $(".rightimg ul").animate({ "margin-left": "0px" });
    start();
  });
});
