var windowWidth = $(window).width();
var windowHeightNative = $(window).height();
let isMainClicked = false
let isProjectOpened = false
let currentPage = "main"
let isSliding = false
let animEnd = false
let lastOpenedProject = {}
let scrollPos = 0
let isMenuOpen = false
let isHomePage = true;
var originalPosition = {};
var originalContainerSize = {};
var originalItemsPosition = [];
var $animatingItem = null;
var isAnimating = false;
let windowWidth2 = windowWidth * 1;
let windowWidth3 = windowWidth * 2;
let windowWidth4 = windowWidth * 3;
let swipersObject = []
let previousWidth = windowWidth;
let isSlideTick = false

let projectsPage = document.querySelector(".page-project")
let items = document.querySelector(".section-projects__items")
let copyMail = document.querySelectorAll("#copyMail")
let sectionAwards = document.querySelector(".section-awards")
let sectionVacancies = document.querySelector(".section-vacancies")
let video = document.querySelector(".section-main__img")
let sectionPage = document.querySelector(".container_gsap")
let scrollContent = document.querySelectorAll('.scroll-content')
let tickerItems = document.querySelectorAll(".ticker__items")

let scrollOne = Scrollbar.init(document.querySelector('.container_gsap'), { damping: 0.04 });
let scrollThree = Scrollbar.init(document.querySelector('.page-about'), { damping: 0.04 });

// --------------------------------------------------------------------------------------------------

function openMenu() {

  if (windowWidth >= 1024) {
    gsap.to($(".header__menu"), {
      right: -40,
      duration: 0.5,
      opacity: 1,
      ease: "power2.inOut",
      onComplete: () => {
        document.querySelector("header").style.zIndex = "340"
      }
    });

    gsap.to($(".header__icon-svg"), {
      left: 20,
      duration: 0.4,
      opacity: 0,
      ease: "power2.inOut",
    });

    gsap.to($(".header__background"), {
      left: 60,
      duration: 0.5,
      width: 600,
      ease: "power2.inOut",
    });

    gsap.to($(".header__blur"), {
      left: 60,
      right: 60,
      duration: 0.4,
      width: 600,
      ease: "power2.inOut",
    });
  }

  else if (windowWidth > 840) {
    gsap.to($(".header__background"), {
      left: 60,
      duration: 1,
      width: 500,
      ease: "power2.inOut",
    });

    gsap.to($(".header__blur"), {
      left: 60,
      duration: 1,
      width: 500,
      ease: "power2.inOut",
    });

    gsap.to($(".header__back"), {
      left: 60,
      duration: 1,
      width: 500,
      ease: "power2.inOut",
    });
  }

  else if (windowWidth > 640) {
    gsap.to($(".header__background"), {
      left: 60,
      duration: 1,
      width: 400,
      ease: "power2.inOut",
    });

    gsap.to($(".header__blur"), {
      left: 60,
      duration: 1,
      width: 400,
      ease: "power2.inOut",
    });

    gsap.to($(".header__back"), {
      left: 60,
      duration: 1,
      width: 400,
      ease: "power2.inOut",
    });
  }

  else if (windowWidth > 450) {
    gsap.to($(".header__background"), {
      left: 60,
      duration: 1,
      width: 390,
      ease: "power2.inOut",
    });

    gsap.to($(".header__blur"), {
      left: 60,
      duration: 1,
      width: 390,
      ease: "power2.inOut",
    });

    gsap.to($(".header__back"), {
      left: 60,
      duration: 1,
      width: 390,
      ease: "power2.inOut",
    });
  }

  else if (windowWidth > 300) {
    gsap.to($(".header__background"), {
      left: 60,
      duration: 1,
      width: "100%",
      ease: "power2.inOut",
    });

    gsap.to($(".header__blur"), {
      left: 60,
      duration: 1,
      width: "100%",
      ease: "power2.inOut",
    });

    gsap.to($(".header__back"), {
      left: 60,
      duration: 1,
      width: "100%",
      ease: "power2.inOut",
    });
  }

  $(".header__menu").css({
    visibility: "visible",
  });
  $(".header__back").css({
    visibility: "visible",
  });

}


function closeMenu() {

  gsap.to($(".header__menu"), {
    right: -200,
    duration: 0.2,
    opacity: 0,
    ease: "power2.inOut",
    onComplete: () => {
      document.querySelector("header").style.zIndex = "0"
    }
  });

  gsap.to($(".header__icon-svg"), {
    left: 0,
    duration: 0.4,
    delay: 0.5,
    opacity: 1,
    ease: "power2.inOut",
  });

  gsap.to($(".header__background"), {
    left: 0,
    duration: 1,
    width: 0,
    ease: "power2.inOut",
  });

  if (windowWidth > 1920) {
    gsap.to($(".header__blur"), {
      left: "calc(100% - 130px)",
      right: 60,
      duration: 0.4,
      width: 60,
      ease: "power2.inOut",
    });
  }

  else if (windowWidth > 1440) {
    if (windowHeightNative <= 840) {
      gsap.to($(".header__blur"), {
        left: "calc(100% - 170px)",
        right: 0,
        duration: 0.4,
        width: 45,
        ease: "power2.inOut",
      });
    }

    else {
      gsap.to($(".header__blur"), {
        left: "calc(100% - 130px)",
        right: 60,
        duration: 0.4,
        width: 60,
        ease: "power2.inOut",
      });
    }

  }

  else if (windowWidth <= 1440 && windowWidth > 1366) {
    gsap.to($(".header__blur"), {
      left: "calc(100% - 120px)",
      right: 60,
      duration: 0.4,
      width: 60,
      ease: "power2.inOut",
    });
  }

  else if (windowWidth <= 1366 && windowWidth > 1280) {
    gsap.to($(".header__blur"), {
      left: "calc(100% - 170px)",
      right: 0,
      duration: 0.4,
      width: 45,
      ease: "power2.inOut",
    });
  }

  else if (windowWidth <= 1280 && windowWidth >= 1024) {
    gsap.to($(".header__blur"), {
      left: "calc(100% - 110px)",
      right: 60,
      duration: 0.4,
      width: 50,
      ease: "power2.inOut",
    });
  }

  $(".header__menu").css({
    visibility: "hidden",
  });
  $(".header__back").css({
    visibility: "hidden",
  });

  gsap.to($(".header__icon-close"), {
    right: -70,
    duration: 0.5,
    opacity: 0,
    ease: "power2.inOut",
    display: "none",
    zIndex: 1000,
  });
}

function loader() {

  const ticketPrev = document.querySelector(".section-slider");
  const tickets = document.querySelectorAll(".section-slider__ticket");
  const paginationContainer = document.querySelector(".pagination");
  const lastTicket = tickets.length - 1


  let current = 0;

  // Инициализация слайдера
  tickets.forEach((ticket, index) => {
    let ticketOrder = (current + index) % tickets.length;
    gsap.set(ticket, {
      zIndex: ticketOrder,
      scale: 1 - 0.08 * (tickets.length - ticketOrder - 1),
      yPercent: 0 + 7 * (tickets.length - ticketOrder - 1),
    });
  });

  tickets.forEach(tick => {
    tick?.addEventListener('mouseover', () => {
      isSliding = true
    })

    tick?.addEventListener("wheel", function (e) {

      if (isScrolling) return; // Если уже идет прокрутка, выходим

      else if (current == lastTicket) {
        isSliding = false
      }

      else {
        isSliding = true
        e.preventDefault(); // Отменяем стандартное поведение прокрутки
        isScrolling = true; // Устанавливаем флаг начала прокрутки

        let delta = e.deltaY; // Значение прокрутки колесика мыши

        if (delta > 0 && !isSlideTick) {
          setTimeout(() => {
            current = (current + 1) % tickets.length;
            animation(current);
            updatePagination();
            isScrolling = false;
          }, 400);

        }

        else if (delta < 0 && current !== 0 && !isSlideTick) {
          setTimeout(() => {
            current = (current - 1) % tickets.length;
            animation(current, true);
            updatePagination();
            isScrolling = false;
          }, 400);
        }

        else {
          current = (tickets.length - 2)
          animation(current, true);
          updatePagination();
          isScrolling = false;
        }
      }
    });

    tick?.addEventListener("click", function (e) {

      if (isScrolling) return; // Если уже идет прокрутка, выходим

      else if (current == lastTicket) {
        isSliding = false
      }

      else {
        current = (current + 1) % tickets.length;
        setTimeout(() => {
          animation(current);
          updatePagination();
          isScrolling = false;
        }, 100);
      }
    });
  })

  // Функция анимации
  const animation = function (ticketNumber, prev) {
    let current_ticket = tickets.length - ticketNumber;
    let activeTicket = tickets[current_ticket];
    let egg = activeTicket?.getAttribute("egg")
    if (!prev) {
      // Анимация активного слайда
      if (activeTicket) {
        gsap.set(activeTicket, {
          zIndex: 10,
        });
        gsap.to(activeTicket, {
          duration: 0.95,
          yPercent: -200,
          onComplete: () => {
            if (egg > 1) {
              activeTicket.style.display = 'none'
            }
          }
        });
      }

      // Анимация остальных слайдов
      tickets.forEach((ticket, index) => {
        let ticketOrder = (ticketNumber + index) % tickets.length;
        gsap.to(ticket, {
          zIndex: ticketOrder,
          opacity: 1 - 0.4 * (tickets.length - ticketOrder - 1),
          scale: 1 - 0.08 * (tickets.length - ticketOrder - 1),
          yPercent: 0 + 7 * (tickets.length - ticketOrder - 1),
          delay: index === current_ticket ? 0.65 : 0.07, // Задержка для активного слайда
        });
        if (Number(egg) != 1 && Number(egg) < Number(ticket.getAttribute("egg"))) {
          ticket.style.display = "none"
        }
      });
      // Обновление пагинации
      updatePagination();
    }

    else {
      activeTicket = tickets[current_ticket - 1]

      gsap.to(activeTicket, {
        duration: 0.4,
        zIndex: current_ticket,
        yPercent: 0,
        display: 'flex',
        onComplete: () => {
          tickets.forEach((ticket, index) => {
            let ticketOrder = (ticketNumber + index) % tickets.length;
            gsap.to(ticket, {
              zIndex: ticketOrder,
              opacity: 1 - 0.4 * (tickets.length - ticketOrder - 1),
              scale: 1 - 0.08 * (tickets.length - ticketOrder - 1),
              yPercent: 0 + 7 * (tickets.length - ticketOrder - 1),
            });

          });
        }
      });

      // Анимация остальных слайдов


      // Обновление пагинации
      updatePagination();
    }
  };

  // Кнопки пагинации
  tickets.forEach((ticket, index) => {
    const button = document.createElement("div");
    button.classList.add("pagination__button");
    button.dataset.index = index;
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      current = index;
      animation(current);
      updatePagination();

      if (index !== lastTicket) {
        tickets.forEach((item, i) => {
          item.style.display = "flex"
        })
      }

      else {
        tickets.forEach((item, i) => {
          if (i > 0) {
            item.style.display = 'none'
          }
        })
      }
    });
    paginationContainer.appendChild(button);
  });

  // Обновление пагинации
  const updatePagination = () => {
    document.querySelectorAll(".pagination__button").forEach((button, index) => {
      button.classList.toggle("active", index === current);
    });
  };

  let isScrolling = false; // Флаг для отслеживания состояния прокрутки

  if (windowWidth < 1024) {
    tickets.forEach((tick) => {
      tick.addEventListener('click', () => {
        current = (current) % tickets.length;
        // Функция для анимации и обновления пагинации с задержкой
        const animateWithDelay = () => {
          animation(current);
          updatePagination();
          isScrolling = false; // Сбрасываем флаг прокрутки
        };

        // Запускаем анимацию с задержкой
        setTimeout(() => {
          animateWithDelay();
        }, 200); // Время задержки в миллисекундах (здесь 300 мс)
      })
    })
  }

  // Начальная настройка пагинации
  updatePagination();
  animation(0)

  $(".header__menu li").on("click", function () {
    setTimeout(() => {
      current = 0
      updatePagination();
      animation(0, true)
      tickets.forEach(item => {
        item.style.display = "flex"
      })
    }, 1000);
  })

}

function openProject(elem) {

  if (!isProjectOpened) {

    if (windowWidth >= 1024) {
      closeMenu()
      document.querySelector(".header__icon").style.display = 'flex'
    }

    elem.querySelectorAll(".projects-item__img").forEach((img) => {
      img.style.objectFit = "contain"
    })

    let thisText = elem.querySelector(".projects-item__text")
    let thisButton = elem.querySelector(".button")
    let thisSlider = elem.querySelector(".swiper")
    let thisSliderBtn = elem.querySelectorAll(".swiper-btn")
    let projectExit = document.querySelector(".projects-exit")

    thisSliderBtn.forEach(btn => {
      gsap.to(btn, {
        opacity: 1,
        ease: 'power2.inOut',
        duration: 1,
      })
    })

    thisSlider.querySelector('.swiper-slide').querySelector('img').src = thisSlider.querySelector('.swiper-slide').querySelector('img').getAttribute('data-src')

    thisSlider.querySelector('.swiper-slide').querySelector('img').onload = (e) => {

      e.target.classList.add('loaded')

      let naturalImgWidth = e.target.naturalWidth;
      let naturalImgHeight = e.target.naturalHeight;

      setTimeout(() => {
        thisText.style.display = "block"
        thisButton.style.display = "block"
      }, 300);


      thisButton.textContent = "Подробнее"

      if (isAnimating || $(elem).hasClass("active")) return;

      $(elem).addClass("active");

      isAnimating = true;
      $animatingItem = $(elem);

      var $container = $animatingItem.closest(".section-projects__items");
      var $items = $container.find(".projects-item");

      var itemOffset = $animatingItem.position();
      var itemWidth = $animatingItem.width();
      var itemHeight = $animatingItem.height();
      var containerWidth = $container.width();
      var containerHeight = $container.height();

      originalPosition = {
        top: itemOffset.top,
        left: itemOffset.left,
        width: itemWidth,
        height: itemHeight,
      };

      originalItemsPosition = [];
      $items.each(function (index, item) {
        var $item = $(item);
        var position = $item.position();
        originalItemsPosition.push({
          top: position.top,
          left: position.left,
          width: $item.width(),
          height: $item.height(),
        });
      });


      $(".animate-background")
        .addClass("active")
        .css("background-color", "rgba(255, 255, 255, 0.5)");

      $animatingItem.addClass("is-animating").css("z-index", 1000);

      var scaleFactor = 3.5;
      $items.each(function (index, item) {
        var $item = $(item);
        var newTop =
          (originalItemsPosition[index].top -
            originalPosition.top +
            (containerHeight / 2 - itemHeight / 2)) *
          scaleFactor;
        var newLeft =
          originalItemsPosition[index].left * scaleFactor -
          originalPosition.left * scaleFactor +
          (containerWidth / 2 - (itemWidth / 2) * scaleFactor);

        gsap.to($item, {
          duration: 1,
          // top: newTop,
          // left: newLeft,
          // width: originalItemsPosition[index].width * scaleFactor,
          // height: originalItemsPosition[index].height * scaleFactor,
          opacity: 0,
          ease: "power2.inOut",
        });
      });

      var height_final = 500;
      var width_final = originalPosition.width * scaleFactor;
      var left_final =
        containerWidth / 2 - (originalPosition.width / 2) * scaleFactor;
      var top_final = 0
      var aspectRatio = naturalImgWidth / naturalImgHeight
      var projectMenuWidth = document.querySelector(".project-menu__menu").getBoundingClientRect().width
      let imgs = document.querySelectorAll(".projects-item.active img")
      imgs.forEach(img => {
        img.style.maxWidth = `${projectMenuWidth}px`
      })


      if (windowWidth <= 1440 && windowWidth > 1366) {
        top_final = 40
        height_final = 660
        width_final = projectMenuWidth
        left_final = (containerWidth - width_final) / 2
      }

      else if (windowWidth <= 1366 && windowWidth > 1280) {
        height_final = 410
        width_final = projectMenuWidth * 0.85
        left_final = (containerWidth - width_final) / 2
      }

      else if (windowWidth <= 1280 && windowWidth >= 1024) {
        height_final = 405
        width_final = projectMenuWidth * 0.85
        top_final = (window.innerHeight - height_final) / 5
        left_final = (containerWidth - width_final) / 2
      }

      else if (windowWidth < 1024 && windowWidth > 700) {
        // if (naturalImgHeight > naturalImgWidth) {
        //   height_final = windowHeightNative * 0.7;
        //   width_final = 650
        //   left_final = (containerWidth - width_final) / 2
        // }

        // else {
        //   height_final = naturalImgHeight * (windowWidth * 0.7 / (naturalImgWidth / 100) / 100);
        //   width_final = windowWidth * 0.7
        //   left_final = (containerWidth - width_final) / 2
        //   top_final = ((windowHeightNative - height_final) / 5) - 10
        // }
        height_final = windowHeightNative * 0.7;
        width_final = 650
        left_final = (containerWidth - width_final) / 2
      }

      else if (windowWidth <= 700 && windowWidth > 430) {
        height_final = windowHeightNative * 0.6;
        width_final = 400
        left_final = (containerWidth - width_final) / 2
      }

      else if (windowWidth <= 430 && windowWidth > 390) {
        height_final = windowHeightNative * 0.5;
        width_final = 350
        left_final = (containerWidth - width_final) / 2
        top_final = naturalImgWidth / naturalImgHeight < 1.15 ? 50 : 0
      }

      else if (windowWidth <= 390) {
        height_final = windowHeightNative * 0.45;
        width_final = 320
        left_final = (containerWidth - width_final) / 2
        top_final = naturalImgWidth / naturalImgHeight < 1.15 ? (windowWidth <= 375 ? 20 : 40) : 0
      }

      else if (windowWidth > 1440 && windowWidth <= 1920) {
        top_final = (((windowHeightNative - (windowHeightNative * 0.7)) / 2) - 125)
        height_final = '70vh'
        width_final = projectMenuWidth - 200
        left_final = (containerWidth - width_final) / 2
      }

      else if (windowWidth > 1920) {
        top_final = (window.innerHeight - height_final) / 16
        height_final = '70vh'
        width_final = 1600
        left_final = (containerWidth - width_final) / 2
      }

      gsap.to($animatingItem, {
        duration: 1,
        top: top_final < 0 ? 0 : top_final,
        left: left_final,
        width: width_final,
        height: height_final,
        opacity: 1,
        ease: "power2.inOut",
        onComplete: function () {
          isAnimating = false;

          let swiper = new Swiper(`.${thisSlider.classList[1]}`, {
            spaceBetween: 100,
            speed: 700,
            loop: true,
            navigation: {
              nextEl: `.swiper-button-next-${thisSlider.classList[1].split("-")[2]}`,
              prevEl: `.swiper-button-prev-${thisSlider.classList[1].split("-")[2]}`,
            },
            mousewheel: {
              enabled: true,
            },
          })
          swipersObject.push(swiper)

          let secondSlide = $animatingItem[0].querySelectorAll('.swiper-slide')[1]
          secondSlide.style.opacity = '1'


          projectExit.style.display = 'flex'

          if (thisSlider.querySelector('.swiper-slide').querySelector('img').getBoundingClientRect().width > thisSlider.querySelector('.swiper-slide').querySelector('img').getBoundingClientRect().height) {
            projectExit.style.width = `${thisSlider.querySelector('.swiper-slide').querySelector('img').getBoundingClientRect().height}px`
            projectExit.style.left = `calc(50% - (${thisSlider.querySelector('.swiper-slide').querySelector('img').getBoundingClientRect().height}px / 2))`
          }

          else {
            projectExit.style.width = `${thisSlider.querySelector('.swiper-slide').querySelector('img').getBoundingClientRect().width}px`
            projectExit.style.left = `calc(50% - (${thisSlider.querySelector('.swiper-slide').querySelector('img').getBoundingClientRect().width}px / 2))`
          }

          projectExit.style.height = `${thisSlider.querySelector('.swiper-slide').querySelector('img').getBoundingClientRect().height}px`

        },
      });

      if (windowWidth > 840) {
        gsap.to($animatingItem.find(".projects-item__title"), {
          scale: 1,
          duration: 0.6,
          ease: "power2.inOut",
        });
      }

      else {
        gsap.to($animatingItem.find(".projects-item__title"), {
          scale: 1.3,
          duration: 0.6,
          ease: "power2.inOut",
        });
      }

      gsap.to($animatingItem.find(".projects-item__text"), {
        opacity: 0,
      });

      currentProjectImgHeight = height_final
      isProjectOpened = true

      $animatingItem[0].addEventListener('mousemove', () => {

      })

      thisSlider.appendChild(projectExit)
    }

  }
}

function project() {
  if (isAnimating || !$animatingItem) return;

  $(".page-project").css({
    overflowY: "scroll",
  });

  isAnimating = true;
  $(".animate-background").removeClass("active").css("background-color", "");

  var $container = $animatingItem.closest(".section-projects__items");
  var $items = $container.find(".projects-item");

  $($animatingItem).removeClass("active");

  let active = $($animatingItem).attr("active");
  if (active == "true") {
    $($animatingItem).attr("active", "false");
    gsap.to($animatingItem, {
      y: 0,
      duration: 1,
      ease: "power2.inOut",
    });
  }

  swipersObject.forEach(swiper => {
    swiper.destroy(true, true)
  })

  /* Анимируем элемент обратно в исходное положение */
  gsap.to($animatingItem, {
    duration: 1,
    top: originalPosition.top,
    left: originalPosition.left,
    width: originalPosition.width,
    height: originalPosition.height,
    scale: 1,
    ease: "power2.inOut",

    onComplete: () => {
      $animatingItem[0].querySelectorAll(".projects-item__img").forEach((img) => {
        img.style.objectFit = "cover"
      })
      let projectsExit = document.querySelector('.projects-exit')
      projectsExit.style.display = "none"
    }


  });

  gsap.to($animatingItem.find(".projects-item__title"), {
    scale: 1,
    color: "black",
    duration: 1,
    ease: "power2.inOut",
  });

  gsap.to($animatingItem.find(".projects-item__text"), {
    opacity: 0,
    duration: 0.5,
    ease: "power2.inOut",
  });

  gsap.to($animatingItem.find(".projects-item__button"), {
    display: 'none',
    duration: 0.5,
    ease: "power2.inOut",
  });

  /* Анимируем каждый элемент обратно в исходное положение */
  $items.each(function (index, item) {
    var $item = $(item);

    gsap.to($item, {
      duration: 1,
      opacity: 1,
      ease: "power2.inOut",
    });
  });

  /* Анимируем контейнер обратно в исходный размер */
  gsap.to($container, {
    duration: 1,
    scale: 1,
    ease: "power2.inOut",
    onComplete: function () {
      /* Убираем абсолютное позиционирование и класс */
      $animatingItem.removeClass("is-animating").css("z-index", "");

      /* Сбрасываем переменные */
      $animatingItem = null;
      isAnimating = false;
    },
  });

  gsap.to($(".projects-item__text"), {
    display: 'none',
  })

  isProjectOpened = false
}

function hideContacts() {
  gsap.to($(".contacts-section"), {
    opacity: 0,
    duration: 0.5,
    ease: "power2.inOut",
    onComplete: function () {
      $(".contacts-section").css("display", "none");
    },
  });

  gsap.to($(".section-page"), {
    display: "block",
    opacity: 1,
    duration: 0.5,
    ease: "power2.inOut",
  });
}

function handleResize() {
  const currentWidth = $(window).width();

  if (currentWidth !== previousWidth) {
    location.reload()
  }
}

function showLogoWithGSAP() {
  gsap.to(".main-logo", { duration: 0.5, opacity: 1, ease: "power2.out" });
}

function hideLogoWithGSAP() {
  gsap.to(".main-logo", { duration: 0.5, opacity: 0, ease: "power2.out" });
}

function updateLogoVisibility() {
  if (isHomePage) {
    $(".main-logo").css("display", "block");
    showLogoWithGSAP();
  } else {
    $(".main-logo").css("display", "none");
    hideLogoWithGSAP();
  }
}

updateLogoVisibility();

// --------------------------------------------------------------------------------------------------

$(".header__icon").on("click", openMenu);

$(".link_main").on('click', () => {

  gsap.to($(".gsap_container"), {
    delay: 0.4,
    x: 0,
    scrollTo: 0,
    overflow: 'scroll',
    duration: 1,
    ease: "power2.inOut",
  });

  if (windowWidth <= 1024) {
    gsap.to($(".page-main"), {
      scrollTo: 0,
      duration: 1,
      ease: "power2.inOut",
    });
  }

  $(".gsap_container__wrapper").css({
    display: "block"
  });

  setTimeout(function () {
    $(".header").removeClass("project");
  }, 400);

  if (currentPage !== "main") {
    scrollOne.scrollTo(0, 0, 0)
  }

  hideContacts();

  // Сброс видео на начало
  const video = document.querySelector('.section-main__img');
  if (video) {
    video.currentTime = 0;
    video.play()
  }

  isMainClicked = true
  currentPage = "main"

  if (isProjectOpened) {
    gsap.to($(".header__icon-close"), {
      right: -50,
      duration: 0.1,
      delay: 0.1,
      opacity: 0,
      ease: "power2.inOut",
    });
  }

  document.querySelector('body').classList.remove("black")

  isHomePage = true;
  showLogoWithGSAP();
})

$(".link_project").on("click", function (e) {

  gsap.to($(".gsap_container"), {
    delay: 0.4,
    x: -windowWidth,
    overflow: 'hidden',
    scrollTo: 0,
    duration: 1,
    ease: "power2.inOut"
  })

  $(".gsap_container__wrapper").css({
    display: "block"
  });

  setTimeout(function () {
    $(".header").addClass("project");
  }, 500);

  gsap.to(".main-logo", {
    y: -200,
    delay: 0,
    duration: 0.6,
    ease: "power1.in",
  },);

  gsap.to($(".page-project"), {
    scrollTo: 0,
    duration: 1,
    ease: "power2.inOut",
  });

  currentPage = "project"

  hideContacts(); // Скрыть раздел контактов

  document.querySelector('body').classList.add("black")

});

$(".link_contcts").on("click", function () {

  gsap.to($(".gsap_container"), {
    delay: 0.4,
    x: -windowWidth3,
    overflow: 'hidden',
    scrollTo: 0,
    duration: 1,
    ease: "power2.inOut",
  });

  $(".gsap_container__wrapper").css({
    display: "block"
  });

  setTimeout(function () {
    $(".header").removeClass("project");
  }, 400);

  gsap.to(".main-logo", {
    y: 0,
    delay: 0,
    duration: 0.7,
    ease: "power1.in",
  });

  currentPage = "contacts"


  if (isProjectOpened) {
    gsap.to($(".header__icon-close"), {
      right: -50,
      duration: 0.1,
      delay: 0.1,
      opacity: 0,
      ease: "power2.inOut",
    });
  }

  document.querySelector('body').classList.remove("black")

})

$(".link_about").on("click", function () {

  gsap.to($(".gsap_container"), {
    delay: 0.4,
    x: -windowWidth4,
    scrollTo: 0,
    overflow: 'hidden',
    duration: 1,
    ease: "power2.inOut",
  });

  let swiperItems = document.querySelector(".section-awards__swiper").querySelectorAll('img')
  swiperItems.forEach(img => {
    img.src = img.getAttribute('data-src')
  })

  if (currentPage !== "about") {
    scrollThree.scrollTo(0, 0, 0)
  }

  $(".gsap_container__wrapper").css({
    display: "block"
  });

  setTimeout(function () {
    $(".header").removeClass("project");
  }, 400);

  gsap.to(".main-logo", {
    y: -400,
    delay: 0,
    duration: 0.6,
    ease: "power1.in",
  });

  hideContacts();

  openMenu();

  gsap.to($(".page-about"), {
    scrollTo: 0,
    duration: 1,
    ease: "power2.inOut",
  });

  currentPage = "about"

  if (isProjectOpened) {
    gsap.to($(".header__icon-close"), {
      right: -50,
      duration: 0.1,
      delay: 0.1,
      opacity: 0,
      ease: "power2.inOut",
    });
  }

  document.querySelector('body').classList.remove("black")

});

$(".projects-item").click(function () {
  openProject(this)
});

$(".projects-item__button").on("click", function (e) {
  let $projectsItemText = $(this).parents(".projects-item").find(".projects-item__text");
  let $projectsItemTitle = $(this).parents(".projects-item").find(".projects-item__title");
  let $projectsItem = $(this).parents(".projects-item")
  let projects__y = parseFloat($projectsItem[0].style.height);
  let $projectsItemHeight = parseFloat($projectsItem[0].style.height);

  if (windowWidth > 1920) {
    projects__y = ($projectsItemHeight * windowHeightNative / 100)
  }

  else if (windowWidth > 1440) {
    projects__y = ($projectsItemHeight * windowHeightNative / 100)
  }

  else if (windowWidth <= 1440 && windowWidth > 1366) {
    projects__y = $projectsItemHeight;
  }

  else if (windowWidth <= 1366 && windowWidth >= 1024) {
    projects__y = 470;
  }

  else if (windowWidth < 1024 && windowWidth > 840) {
    projects__y = parseFloat($projectsItem[0].style.width) / parseFloat($projectsItem[0].style.height) > 1.15 ? $projectsItemHeight : $projectsItemHeight - 80;
  }

  else if (windowWidth <= 840 && windowWidth >= 600) {
    projects__y = parseFloat($projectsItem[0].style.width) / parseFloat($projectsItem[0].style.height) > 1.15 ? $projectsItemHeight + 50 : $projectsItemHeight - 60;
    // projects__y = $projectsItem[0].getBoundingClientRect().height > $projectsItem[0].getBoundingClientRect().width ? $projectsItem[0].getBoundingClientRect().height : $projectsItem[0].getBoundingClientRect().height + (0.15 * $projectsItem[0].getBoundingClientRect().height)
  }

  else if (windowWidth < 600 && windowWidth >= 450) {
    projects__y = parseFloat($projectsItem[0].style.width) / parseFloat($projectsItem[0].style.height) > 1.15 ? $projectsItemHeight + parseFloat($projectsItem[0].style.top) + 80 : $projectsItemHeight + 50;
  }

  else if (windowWidth < 450 && windowWidth > 380) {

    if ($projectsItem[0].querySelectorAll('img')[0].naturalWidth / $projectsItem[0].querySelectorAll('img')[0].naturalHeight < 1) {
      projects__y = parseFloat($projectsItem[0].style.height) + 100
    }

    else if ($projectsItem[0].querySelectorAll('img')[0].naturalWidth / $projectsItem[0].querySelectorAll('img')[0].naturalHeight > 1.15) {
      projects__y = parseFloat($projectsItem[0].style.height) + 70
    }

    else {
      projects__y = parseFloat($projectsItem[0].style.height) + 130
    }

  }

  else {

    if (e.target.parentElement.querySelector(".projects-item__text").getBoundingClientRect().height > 400) {
      projects__y = parseFloat($projectsItem[0].style.width) / parseFloat($projectsItem[0].style.height) > 1.15 ? $projectsItemHeight + parseFloat($projectsItem[0].style.top) + 80 : $projectsItemHeight + 100;
    }

    else {
      projects__y = parseFloat($projectsItem[0].style.width) / parseFloat($projectsItem[0].style.height) > 1.15 ? $projectsItemHeight + parseFloat($projectsItem[0].style.top) + 80 : $projectsItemHeight + 60;
    }
  }

  let projects = document.querySelectorAll(".projects-item")
  let projects__img = $(this)
    .parents(".projects-item")
    .children(".projects-item__img");
  let projects__item = $(this).parents(".projects-item");
  let active = projects__item.attr("active");
  let currentText = this.parentElement.querySelector(".projects-item__title")
  let currentSlider = e.target.parentElement.parentElement.querySelector(".swiper")

  if (active == "true") {
    this.textContent = "Подробнее"
    projects__item.attr("active", "false");
    gsap.to(projects__item, {
      y: 0,
      duration: 1,
      ease: "power2.inOut",
    });
    gsap.to(currentSlider, {
      opacity: 1,
      duration: 1,
      ease: "power2.inOut",
    });
    gsap.to($projectsItemTitle, {
      display: "block",
      duration: 0.5,
      ease: "power2.inOut",
    });
    gsap.to(currentText, {
      color: 'black',
      duration: 0.5,
      ease: "power2.inOut",
    });
    gsap.to($projectsItemText, {
      opacity: 0,
      duration: 0.5,
      ease: "power2.inOut",
    })
  }
  else {
    this.textContent = "Закрыть"
    projects__item.attr("active", "true");
    gsap.to(projects__item, {
      y: -projects__y,
      duration: 1,
      ease: "power2.inOut",
    });
    gsap.to(currentSlider, {
      opacity: 0,
      duration: 1,
      ease: "power2.inOut",
    });
    gsap.to(currentText, {
      color: 'white',
      duration: 0.5,
      ease: "power2.inOut",
    });
    gsap.to($projectsItemText, {
      opacity: 1,
      duration: 0.5,
      ease: "power2.inOut",
    })

  }
});

window.addEventListener('keydown', (e) => {
  if (e.key == "Escape" && isProjectOpened) {
    project();
    let item = e.target.parentElement
    let itemButton = item.querySelector(".projects-item__button")
    let itemInfo = item.querySelector(".projects-item__text")

    gsap.to(itemButton, {
      display: "none",
    })
    gsap.to(itemInfo, {
      display: "none"
    })

    gsap.to($(".projects-item__title"), {
      scale: 1,
      color: 'black',
      y: 0,
      duration: 1,
      ease: "power2.inOut",
    });


    gsap.to($(".swiper"), {
      opacity: 1,
      duration: 1,
      ease: "power2.inOut",
    });

    if (windowWidth >= 1024) {
      document.querySelector(".header__icon").style.display = 'none'
      openMenu()
    }

    gsap.to($(".header__icon-close"), {
      right: -50,
      duration: 0.1,
      delay: 0.1,
      opacity: 0,
      ease: "power2.inOut",
    });

    gsap.to($(".page-project"), {
      scrollTo: scrollPos,
      duration: 1,
      ease: "power2.inOut",
    });
  }

})

$(".animate-background").click(function (e) {

  let projectsPage = document.querySelector(".page-project")
  projectsPage.style.overflowY = 'scroll'

  project();
  let item = e.target.parentElement
  let itemButton = item.querySelector(".projects-item__button")
  let itemInfo = item.querySelector(".projects-item__text")

  gsap.to(itemButton, {
    display: "none",
  })
  gsap.to(itemInfo, {
    display: "none"
  })

  gsap.to($(".projects-item__title"), {
    scale: 1,
    color: 'black',
    y: 0,
    duration: 1,
    ease: "power2.inOut",
  });


  gsap.to($(".swiper"), {
    opacity: 1,
    duration: 1,
    ease: "power2.inOut",
  });

  if (windowWidth >= 1024) {
    document.querySelector(".header__icon").style.display = 'none'
    openMenu()
  }

  gsap.to($(".header__icon-close"), {
    right: -50,
    duration: 0.1,
    delay: 0.1,
    opacity: 0,
    ease: "power2.inOut",
  });

  gsap.to($(".page-project"), {
    scrollTo: scrollPos,
    duration: 1,
    ease: "power2.inOut",
  });

});

$(".project-menu__search").click(function (event) {
  $(this).addClass("active");
  event.stopPropagation();
});

$(document).click(function (event) {
  if (!$(event.target).closest(".project-menu__search").length) {
    $(".project-menu__search").removeClass("active");
  }
});

$(".link_contacts").on("click", function () {
  gsap.to($(".gsap_container"), {
    x: -windowWidth2,
    duration: 1,
    ease: "power2.inOut",
  });

  setTimeout(function () {
    $(".header").removeClass("project");
  }, 400);

  gsap.to(".main-logo", {
    y: 0,
    delay: 0,
    duration: 0.7,
    ease: "power1.in",
  });

  currentPage = "contacts"
});

$(".header__icon").on("click", () => {
  if (windowWidth > 1024) {
    gsap.to($(".header__icon-close"), {
      right: 60,
      duration: 0.1,
      opacity: 1,
      ease: "power2.inOut",
      display: "flex",
    });
  }
});

$(".header__icon-close").on("click", () => {

  if (windowWidth > 1024) {
    gsap.to($(".header__icon-close"), {
      right: -70,
      duration: 0.4,
      opacity: 0,
      ease: "power2.inOut",
      display: "none",
      zIndex: 1000,
      onComplete: closeMenu()
    });
  }
});

$(".projects-item").on("click", () => {
  gsap.to($(".page-project"), {
    scrollTo: 0,
    duration: 1,
    ease: "power2.inOut",
  });
})

$(".projects-item__img").on("click", (event) => {
  if (isProjectOpened) {
    let scrollPosition = scrollPos
    event.stopPropagation(); // Предотвращаем срабатывание события клика на контейнере
    project()
    gsap.to($(".projects-item__button"), {
      display: "none"
    })
    gsap.to($(".projects-item__text"), {
      display: "none"
    })
    gsap.to($(".projects-item__button"), {
      display: "none"
    })
    if (windowWidth > 1024) {
      document.querySelector(".header__icon").style.display = 'none'
      openMenu()
    }
    openMenu()
    gsap.to($(".header__icon-close"), {
      right: -50,
      duration: 0.1,
      delay: 0.1,
      opacity: 0,
      ease: "power2.inOut",
    });

    let projectsPage = document.querySelector(".page-project")
    projectsPage.style.overflowY = 'scroll'
    gsap.to($(".page-project"), {
      scrollTo: scrollPos,
      duration: 1,
      ease: "power2.inOut",
    });
  }

  else {
    scrollPos = document.querySelector('.page-project').scrollTop
  }
})

window.addEventListener('resize', handleResize);

document.addEventListener("DOMContentLoaded", function () {
  const lazyImages = document.querySelectorAll('img');

  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src; // Устанавливаем src изображения

        img.classList.add('blur-animation'); // Добавляем класс с размытием

        img.onload = function () {
          img.classList.add('loaded'); // После загрузки изображения добавляем класс loaded
        };

        img.onerror = function () {
          img.setAttribute('src', img.getAttribute('src').replace('x2', ''))
        }

        observer.unobserve(img); // Отключаем наблюдение
      }
    });
  }, {
    rootMargin: '1000px'
  });

  lazyImages.forEach(image => {
    imageObserver.observe(image); // Начинаем наблюдение за изображением
  });


  function handleIntersect(entries, observer) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('anim'); // Добавляем класс для анимации
        observer.unobserve(entry.target); // Убираем наблюдение за этой секцией
      }
    });
  }

  const options = {
    root: null, // Используем viewport как корень
    rootMargin: '0px 0px -30% 0px', // Увеличиваем область видимости
    threshold: 0 // Секция должна пересекаться на 0%
  };

  const observer = new IntersectionObserver(handleIntersect, options);

  const sections = document.querySelectorAll('.section');
  sections.forEach(section => {
    observer.observe(section);
  });

  function handleLogo(entries) {
    entries.forEach(entry => {
      const logo = document.querySelector('.main-logo');
      if (animEnd) {
        if (entry.isIntersecting && entry.target.classList.contains('section-main') == true) {
          gsap.to(".main-logo", {
            y: 0,
            duration: 1,
            ease: "power3.out",
          });
          video.play()
        } else {
          gsap.to(".main-logo", {
            y: -350,
            duration: 2,
            ease: "power3.out",
          });
          let video = document.querySelector(".section-main__img")
          video?.pause()
        }
      }
    });
  }

  const logoObserver = new IntersectionObserver(handleLogo, {
    threshold: [0.5],
  });

  const header = document.querySelector('.section-main');
  logoObserver.observe(header);
});

copyMail.forEach((btn) => {
  btn.addEventListener('click', () => {
    let textToCopy = btn.parentElement.querySelector("a").textContent
    navigator.clipboard.writeText(textToCopy)
    btn.querySelector('img').src = './img/check.svg'
    setTimeout(() => {
      btn.querySelector('img').src = btn.querySelector('img').getAttribute('data-src')
    }, 1000);
  })
})

sectionAwards.addEventListener('mouseover', () => {
  document.querySelector('body').classList.add("black")
})

sectionAwards.addEventListener('mouseout', () => {
  document.querySelector('body').classList.remove("black")
})

sectionVacancies.addEventListener('mouseover', () => {
  document.querySelector('body').classList.add("black")
})

sectionVacancies.addEventListener('mouseout', () => {
  document.querySelector('body').classList.remove("black")
})

video.addEventListener('ended', () => {

  gsap.to(scrollContent[0], {
    transform: `translateY(-${windowHeightNative}px)`,
    duration: 2,
    ease: 'power2.inOut',
    onComplete: () => {
      scrollOne.offset.y = windowHeightNative
    }
  })

})

tickerItems.forEach(i => {
  i.addEventListener('animationend', () => {
    i.style.animationDirection = 'reverse'
  })
})

$(document).ready(function () {
  {

    $('.link_project, .link_about, .link_contcts').on('click', function () {
      isHomePage = false;
      hideLogoWithGSAP();
    });

    $('.link_main, .link_about, .link_contcts').on('click', function () {
      gsap.to($(".swiper"), {
        opacity: 1,
        duration: 1,
        ease: "power2.inOut",
      });

      gsap.to('.projects-item__title', {
        color: 'black',
        duration: 0.5,
        ease: "power2.inOut",
      });

      gsap.to('.projects-item__button', {
        display: 'none',
        duration: 0.5,
        ease: "power2.inOut",
      });
    });

    if (windowWidth < 1024) {
      gsap.to($(".gsap_container"), {
        overflowY: "scroll",
        overflowX: "hidden",
        scrollTo: 0,
        duration: 1,
        ease: "power2.inOut"
      })

    }
  }

  {
    gsap.to(".main-logo", {
      y: 0,
      scale: 1,
      delay: 1.6,
      duration: 1,
      ease: "power3.in",
    });

    var windowHeight = $(window).height();


    if (windowWidth > 1024) {
      gsap.to(".preloader_white", {
        y: -windowHeight * 2,
        duration: 1,
        delay: 0,
        ease: CustomEase.create("custom",
          "M0,0 C0.17,0 0.361,0.008 0.409,0.073 0.559,0.278 0.516,0.226 0.559,0.279 0.669,0.414 0.62,0.37 0.7,0.4 0.992,0.508 0.699,0.399 1,0.51 "
        ),
        onComplete: function () {
          $(".site-content").fadeIn();
          loader();
        },
      });

      gsap.to(".preloader_black", {
        y: -windowHeight * 2,
        duration: 0.7,
        delay: 1.5,
        ease: "power1.inOut",
        onComplete: () => {
          animEnd = true
        }
      });
    }

    else {
      gsap.to(".preloader_white", {
        y: -windowHeight * 3,
        duration: 1,
        delay: 0,
        ease: CustomEase.create("custom",
          // "M0,0 C0.17,0 0.361,0.008 0.409,0.073 0.559,0.278 0.516,0.226 0.559,0.279 0.669,0.414 0.62,0.37 0.7,0.4 0.992,0.508 0.699,0.399 1,0.51 "
          "M0,0 C0.17,0 0.361,0.008 0.409,0.073 0.559,0.278 0.516,0.226 0.559,0.279 0.669,0.414 0.62,0.37 0.7,0.4 0.992,0.508 0.699,0.399 1,0.51 "
        ),
        onComplete: function () {
          $(".site-content").fadeIn();
          loader();
        },
      });

      gsap.to(".preloader_black", {
        y: -windowHeight * 3,
        duration: 0.7,
        delay: 1.5,
        ease: "power1.inOut",
        onComplete: () => {
          animEnd = true
        }
      });
    }
  }

  {
    openMenu();
  }

  /* ФИЛЬТР */
  {
    const allCheckbox = $("#all");
    const filters = $(".project-menu__li");
    const items = $(".projects-item");
    const itemsContainer = $(".section-projects__items");

    function updateFilters(someClass) {

      let classes = someClass ? ['.category5'] : filters
        .filter(".active")
        .not("#all")
        .map(function () {
          return "." + this.id;
        })
        .get();

      /* Фильтруем элементы в соответствии с выбранными категориями */
      const matches = classes.length
        ? items.filter(function () {
          return classes.some((cls) => $(this).hasClass(cls.slice(1)));
        })
        : items;

      /* Получаем текущие прямоугольники элементов и контейнера */
      const currentRects = items.map(function () {
        return $(this).get(0).getBoundingClientRect();
      });
      const containerRect = itemsContainer.get(0).getBoundingClientRect();

      /* Устанавливаем позицию элементов перед анимацией */
      items.each(function (index) {
        const currentRect = currentRects[index];
        $(this).css({
          position: "absolute",
          top: currentRect.top - containerRect.top + "px",
          left: currentRect.left - containerRect.left + "px",
        });
      });

      let itemsPerRow = 3;
      let gapSize = 160;
      let projectMenuWidth = document.querySelector(".project-menu__menu")?.getBoundingClientRect().width
      let projectsContainer = document.querySelector(".section-projects__items")
      let projectItemWidth = document.querySelector(".projects-item")?.getBoundingClientRect().width

      if (windowWidth < 400) {
        projectsContainer.style.width = `${projectMenuWidth}px`
        itemsPerRow = 2;
        gapSize = 60
      }

      else if (windowWidth < 430) {
        itemsPerRow = 2;
        gapSize = 80
      }

      else if (windowWidth < 700) {
        itemsPerRow = 2;
        gapSize = 80;
      }

      else if (windowWidth < 840) {
        gapSize = 80;
      }

      else if (windowWidth <= 1024) {
        gapSize = 100;
      }

      else if (windowWidth <= 1280) {
        gapSize = 135;
      }

      /* Применяем анимацию для соответствующих элементов */
      matches.each(function (index) {
        const row = Math.floor(index / itemsPerRow);
        const col = index % itemsPerRow;
        const x = col * ($(this).outerWidth() + gapSize);
        const y = row * ($(this).outerHeight() + gapSize);

        gsap.to(this, {
          opacity: 1,
          scale: 1,
          duration: 0.5,
        });
        this.style.top = y + "px"
        this.style.left = x + "px"

      });

      /* Применяем анимацию для неподходящих элементов */
      items.not(matches).each(function () {
        gsap.to(this, {
          opacity: 0,
          scale: 0,
          duration: 0.5,
        });
      });

      let projectsSection = document.querySelector('.section-projects__items')
      let someHeight = 270
      let addedHeight = 0

      if (windowWidth <= 1280 && windowWidth > 1024) {
        someHeight = 220
      }

      else if (windowWidth <= 1024 && windowWidth > 840) {
        someHeight = 180
        addedHeight = 40
      }

      else if (windowWidth <= 840 && windowWidth > 700) {
        someHeight = 160
        addedHeight = 40
      }

      else if (windowWidth <= 700) {
        someHeight = 145
        addedHeight = 40
      }

      projectsSection.style.height = `${Math.ceil(matches.length / itemsPerRow) * (someHeight + gapSize) + addedHeight}px`

    }

    /* Обработчики событий для фильтров */
    filters.on("click", function () {
      $(".project-menu__li").removeClass("active");
      $(this).addClass("active");

      if (!$(this).is("#all")) {
        allCheckbox.removeClass("active");
      }
      project();
      gsap.to($(".page-project"), {
        scrollTo: 0,
        duration: 1,
        ease: "power2.inOut",
      });

      setTimeout(() => {
        updateFilters();
      }, 1000);
      openMenu()

      let searchBar = document.querySelector(".project-menu__search input")
      searchBar.value = ""

    });

    /* Вызываем функцию updateFilters после загрузки страницы для установки начального состояния */
    $(window).on("load", function () {
      const containerRect = itemsContainer?.get(0).getBoundingClientRect();
      items.each(function () {
        const rect = $(this).get(0).getBoundingClientRect();
        $(this).css({
          position: "absolute",
          top: rect.top - containerRect.top + "px",
          left: rect.left - containerRect.left + "px",
        });
      });
      updateFilters();
    });

    let projectSearch = document.querySelector(".project-menu__search")
    let projects = document.querySelector(".page-project").querySelectorAll(".projects-item")

    $(".header__menu li").on("click", function () {

      setTimeout(() => {
        let selectedCategory = document.querySelector(".project-menu__selected")
        selectedCategory.textContent = "Все"

        $(".project-menu__li").removeClass("active");
        allCheckbox.addClass("active");
        updateFilters();
        project();
        projectSearch.value = ""
      }, 1000);

    });

    // ПОИСК
    projectSearch.addEventListener('input', (e) => {
      let inpText = e.target.value.toLowerCase(); // Введенный текст в нижнем регистре
      projects.forEach((proj) => {
        let titleText = proj.querySelector(".projects-item__title").textContent.toLowerCase(); // Название проекта в нижнем регистре

        if (inpText.length >= 1) {
          // Проверяем, содержится ли введенный текст в названии проекта
          if (titleText.includes(inpText) && proj.style.transform !== 'scale(0, 0)') {
            proj.classList.add('category5');
            project();
            setTimeout(() => {
              updateFilters(true);
            }, 300);
          } else {
            proj.classList.remove('category5');
          }
        } else {
          proj.classList.remove('category5');
          setTimeout(() => {
            updateFilters();
          }, 300);
        }
      });
    });

    // КНОПКИ СЛАЙДЕРА
    let links = document.querySelectorAll(".section-slider__project-link")
    links = [...links]
    links.reverse()

    links.forEach((i, index) => {
      i.addEventListener('click', (e) => {
        e.preventDefault()
        e.stopPropagation()

        let clickedImgSrc = e.currentTarget.parentElement.querySelector(".section-slider__img").src
        let projects = document.querySelector(".page-project").querySelectorAll(".projects-item")
        let gsapCont = document.querySelector(".gsap_container")
        let projectsPage = document.querySelector(".page-project")
        gsapCont.style.overflowY = 'hidden'

        updateFilters()
        project()
        openProject(projects[index])



        $(".gsap_container__wrapper").css({
          display: "block"
        });

        gsap.to($(".gsap_container"), {
          delay: 1,
          x: -windowWidth,
          duration: 1,
          ease: "power2.inOut",
          onComplete: () => {
            document.querySelector('body').classList.add('black')
          }
        });

        setTimeout(function () {
          $(".header").addClass("project");
        }, 500);

        gsap.to($(".page-project"), {
          scrollTo: 0,
          duration: 1,
          ease: "power2.inOut",
        });

        gsap.to($(".page-main"), {
          scrollTo: 0,
          duration: 1,
          ease: "power2.inOut",
        });

        currentPage = "project"

        hideContacts(); // Скрыть раздел контактов

        if (windowWidth < 1024) {
          gsap.to($(".gsap_container"), {
            scrollTo: 0,
            duration: 1,
            ease: "power2.inOut"
          })

        }
      })
    })
  }
})

// -------------------------------------------------------------------------------------------

document.querySelector('.container_gsap').style.overflow = 'visible'

$(".gsap_container").css({
  width: Number(windowWidth4) + Number(windowWidth2) + "px",
});

$(".section-page").css({
  "min-width": windowWidth + "px",
  "max-width": windowWidth + "px",
});

// -------------------------------------------------------------------------------------------

if (windowWidth <= 1200) {

  let isOpenedMenu = false
  let projectMenuBtn = document.querySelector(".project-menu__category")
  let projectMenuBcg = document.querySelector(".project-menu__bcg")

  projectMenuBtn.addEventListener('click', () => {
    if (isOpenedMenu) {

      gsap.to(projectMenuBcg, {
        width: 0,
        height: 0,
        top: 0,
        opacity: 0,
        duration: 0.8,
        ease: "power2.inOut",
        onComplete: () => {
          gsap.to(projectMenuBcg, {
            display: 'none',
          })
        }
      })

      projectMenuBtn.classList.remove('open')

      isOpenedMenu = false
    }

    else {
      gsap.to(projectMenuBcg, {
        width: '200px',
        height: '265px',
        top: 'calc(100% + 15px)',
        display: 'flex',
        opacity: 1,
        duration: 0.8,
        ease: "power2.inOut",
      })

      projectMenuBtn.classList.add('open')

      isOpenedMenu = true
    }
  })

  projectMenuBcg.querySelectorAll('li').forEach(i => {
    i.addEventListener('click', () => {
      gsap.to(projectMenuBcg, {
        width: 0,
        height: 0,
        top: 0,
        opacity: 0,
        duration: 0.8,
        ease: "power2.inOut",
        onComplete: () => {
          gsap.to(projectMenuBcg, {
            display: 'none',
          })
        }
      })

      projectMenuBtn.classList.remove('open')

      isOpenedMenu = false

      setTimeout(() => {
        projectMenuBtn.querySelector('h5').textContent = i.textContent
      }, 500);

    })
  })

  document.querySelector('.section-projects').addEventListener('click', () => {
    gsap.to(projectMenuBcg, {
      width: 0,
      height: 0,
      top: 0,
      opacity: 0,
      duration: 0.8,
      ease: "power2.inOut",
      onComplete: () => {
        gsap.to(projectMenuBcg, {
          display: 'none',
        })
      }
    })

    projectMenuBtn.classList.remove('open')

    isOpenedMenu = false
  })

  document.querySelector('.section-projects').addEventListener('wheel', () => {
    gsap.to(projectMenuBcg, {
      width: 0,
      height: 0,
      top: 0,
      opacity: 0,
      duration: 0.8,
      ease: "power2.inOut",
      onComplete: () => {
        gsap.to(projectMenuBcg, {
          display: 'none',
        })
      }
    })

    projectMenuBtn.classList.remove('open')

    isOpenedMenu = false
  })

  document.querySelector('.section-projects').addEventListener('touchstart', () => {
    gsap.to(projectMenuBcg, {
      width: 0,
      height: 0,
      top: 0,
      opacity: 0,
      duration: 0.8,
      ease: "power2.inOut",
      onComplete: () => {
        gsap.to(projectMenuBcg, {
          display: 'none',
        })
      }
    })

    projectMenuBtn.classList.remove('open')

    isOpenedMenu = false
  })

}

if (windowWidth > 1920) {
  let imgs = document.querySelectorAll('.section-projects__items img')
  imgs.forEach(img => {
    img.setAttribute("data-src", img.getAttribute('data-src').replace(/\.(?=[^.]*$)/, 'x2.'))
  })
}

Array.from(document.querySelectorAll(".section-photo__title"))[1].style.color = "white"