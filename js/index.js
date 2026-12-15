let games = [
  {
    Image: "images/latest-games-1.png",
    badgeOneIcon: `<i class="fa-solid fa-gamepad"></i>`,
    badgeOneDesc: "Adventure",
    badgeTwoIcon: `<i class="fa-solid fa-users"></i>`,
    badgeTwoDesc: "Multiplayers",
    name: "Alien Companions",
  },
  {
    Image: "images/latest-games-2.png",
    badgeOneIcon: `<i class="fa-solid fa-flag-checkered"></i>`,
    badgeOneDesc: "RACING",
    badgeTwoIcon: `<i class="fa-solid fa-bolt"></i>`,
    badgeTwoDesc: "SCI-FI",
    name: "Cyber Run 2099",
  },
  {
    Image: "images/latest-games-3.png",
    badgeOneIcon: `<i class="fa-solid fa-skull"></i>`,
    badgeOneDesc: "ACTION",
    badgeTwoIcon: `<i class="fa-solid fa-microchip"></i>`,
    badgeTwoDesc: "GEFORCE",
    name: "The Legend of Zelda: Tears of the Kingdom",
  },
  {
    Image: "images/latest-games-4.png",
    badgeOneIcon: `<i class="fa-solid fa-shield"></i>`,
    badgeOneDesc: "RPG",
    badgeTwoIcon: `<i class="fa-solid fa-wand-magic-sparkles"></i>`,
    badgeTwoDesc: "FANTASY",
    name: "Aetheria Chronicles",
  },
  {
    Image: "images/latest-games-5.png",
    badgeOneIcon: `<i class="fa-solid fa-crosshairs"></i>`,
    badgeOneDesc: "SHOOTER",
    badgeTwoIcon: `<i class="fa-solid fa-user-group"></i>`,
    badgeTwoDesc: "CO-OP",
    name: "Warfront Protocol",
  },
  {
    Image: "images/latest-games-6.png",
    badgeOneIcon: `<i class="fa-solid fa-futbol"></i>`,
    badgeOneDesc: "FOOTBALL",
    badgeTwoIcon: `<i class="fa-solid fa-wand-magic-sparkles"></i>`,
    badgeTwoDesc: "FANTASY",
    name: "Shot Striker",
  },
  {
    Image: "images/latest-games-7.png",
    badgeOneIcon: `<i class="fa-solid fa-trophy"></i>`,
    badgeOneDesc: "SPORTS",
    badgeTwoIcon: `<i class="fa-solid fa-fire"></i>`,
    badgeTwoDesc: "LEAGUE",
    name: "Epic Gaming League",
  },
  {
    Image: "images/latest-games-8.png",
    badgeOneIcon: `<i class="fa-solid fa-rocket"></i>`,
    badgeOneDesc: "SPACE",
    badgeTwoIcon: `<i class="fa-solid fa-globe"></i>`,
    badgeTwoDesc: "EXPLORATION",
    name: "Barren alien worlds",
  },
  {
    Image: "images/latest-games-9.png",
    badgeOneIcon: `<i class="fa-solid fa-skull"></i>`,
    badgeOneDesc: "ACTION",
    badgeTwoIcon: `<i class="fa-solid fa-dungeon"></i>`,
    badgeTwoDesc: "FUTURISTIC",
    name: "Cloveland Quest",
  },
];

let userContactData = {};

// start show the website when it is ready
$(document).ready(function () {
  $(".loader").fadeOut(1000, function () {
    $(".loading-screen").fadeOut(1000, function () {
      $("#loading").remove();
      $("body").css("overflow", "auto"); // allow scrolling again
      console.log("page ready");
    });
  });
});

// change navbar link while scrolling
$(window).on("scroll", function () {
  const navHeight = $("nav").outerHeight();
  const scrollPos = $(window).scrollTop() + navHeight + 1;

  $("#home, #games, #whatWeDo, #team, #contact").each(function () {
    const top = $(this).offset().top;
    const bottom = top + $(this).outerHeight();
    const id = $(this).attr("id");

    if (scrollPos >= top && scrollPos < bottom) {
      $("a.nav-link[href='#" + id + "']").css("color", "#cbfe1c");
    } else {
      $("a.nav-link[href='#" + id + "']").css("color", "#fff");
    }
  });
});

// Games section
function viewOurGames() {
  let gamesContainer = document.querySelector("#games .carousel-inner");
  cartoona = ``;
  for (const element of games) {
    cartoona += `<div class="carousel-item">
                        <div class="game rounded-5 position-relative">
                            <img src="${element.Image}" class="d-block rounded-5" alt="...">

                            <div class="game-info p-5 rounded-5 position-absolute top-0 start-0 w-100 h-100">
                                <div class="position-relative d-flex flex-column justify-content-between w-100 h-100">
                                    <div class="game-badges">
                                        <span class="badge bg-black bg-opacity-50 fw-bold text-uppercase">${element.badgeOneIcon} ${element.badgeOneDesc}</span>
                                        <span class="badge bg-black bg-opacity-50 fw-bold text-uppercase">${element.badgeTwoIcon} ${element.badgeTwoDesc}</span>
                                    </div>
                                    <h3 class="fw-bold text-lg">${element.name}</h3>
                                </div>
                            </div>
                        </div>
                    </div>`;
  }
  gamesContainer.innerHTML = cartoona;
}
viewOurGames();

function viewGamesOnBtn() {
  let gamesContainer = document.querySelector("#games .drawer-body .row");
  cartoona = ``;
  for (const element of games) {
    cartoona += `
      <div class="lg:col-4 md:col-6">
        <div class="game rounded-5 position-relative">
          <img src="${element.Image}" class="d-block rounded-5" alt="${element.name}">

          <div class="game-info p-5 rounded-5 position-absolute top-0 start-0 w-100 h-100">
            <div class="position-relative d-flex flex-column justify-content-between w-100 h-100">
              <div class="game-badges">
                <span class="badge bg-black bg-opacity-50 fw-bold text-uppercase">${element.badgeOneIcon} ${element.badgeOneDesc}</span>
                <span class="badge bg-black bg-opacity-50 fw-bold text-uppercase">${element.badgeTwoIcon} ${element.badgeTwoDesc}</span>
              </div>
              <h3 class="fw-bold text-lg">${element.name}</h3>
            </div>
          </div>
        </div>
      </div>`;
  }
  gamesContainer.innerHTML = cartoona;
}
$(`button[data-bs-toggle="drawer"]`).click(function () {
  viewGamesOnBtn();
});

// contact section

function showAlert(message) {
  $("#alertPlaceholder").html(`
    <div class="alert theme-danger alert-dismissible fade show d-flex align-items-center" role="alert">
      <p class="mb-0">${message}</p>
      <button type="button" class="btn-close ms-auto" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>
  `);
}

$("#contactBtn").click(function (e) {
  e.preventDefault();

  let fname = $("#fnameInput").val().trim();
  let lname = $("#lnameInput").val().trim();
  let email = $("#emiilInput").val().trim();
  let message = $("#messageInput").val().trim();
  let subscribe = $("#subscrib").is(":checked");
  let subjectRole = $("#contact .menu-item.selected").data("subject");

  if (fname && lname && email && message) {
    $("#alertPlaceholder").empty();
    userContactData = {
      firstName: fname,
      lastName: lname,
      email: email,
      subject: subjectRole,
      mess: message,
      isSubscribe: subscribe,
    };
    console.log(userContactData);
    $(".ContactSuccess").fadeIn(500);

    const timerId = setTimeout(function () {
      $(".ContactSuccess").fadeOut(500);
    }, 2000);
  } else {
    showAlert("Please enter all info on form to contact us");
  }
});

// nice scroller
$("nav a[href^='#']").click(function (e) {
  let sectionLink = $(e.target).attr("href");
  let sectionOffset = $(sectionLink).offset().top - $("nav").outerHeight();
  $("body,html").animate({ scrollTop: sectionOffset }, 1000, "linear");
});
