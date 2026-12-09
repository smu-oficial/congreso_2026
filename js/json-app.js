"use strict";
window.addEventListener("load", function () {
  /**
   * Code to print JSON data in web page via HttpRequest
   * @author Dario Rodal <dario.rodal.s@gmail.com>
   * @version 1.1.0
   */
  const requestURL = "js/data.json"; // local API URL
  const http = new XMLHttpRequest();
  http.open("get", requestURL, true);
  http.overrideMimeType("text/plain");
  http.send();
  http.onload = function () {
    if (this.readyState == 4 && this.status == 200) {
      let obj = JSON.parse(this.responseText);
      cardSection(obj, "Directiva");
      cardSection(obj, "Sociedades");
      inviteSection(obj, "Invitadas");
      inviteSection(obj, "Alianza");
      teacherSection(obj);
      // committeeSection(obj, "Nacionales");
      committeeSection(obj, "Comite");
      priceSection(obj);
      // housingSection(obj);
      contactSection(obj);
    }
  };
  function cardSection (obj, select) {
    switch (select) {
      case "Directiva":
        var content = document.getElementById("directive-data");
        var theme = "blue-alt";
        var item = obj[ "Directiva" ];
        break;
      case "Sociedades":
        var content = document.getElementById("societies-data");
        var theme = "blue-alt";
        var item = obj[ "Sociedades" ];
        default:
        break;
    }
    let people = "";
    for (var i = 0; i < item.length; i++) {
      let sources = '';
      const pictures = item[i].media;
      for (let j = 0; j < pictures.length; j++) {
        sources +=`
        <picture>
          <source srcset="${pictures[j].source1}" media="(max-width:640px)">
          <source srcset="${pictures[j].source1}" media="(max-width:430px)">
          <source srcset="${pictures[j].source2}" media="(max-width:768px)">
          <source srcset="${pictures[j].source3}" media="(max-width:1280px)">
          <source srcset="${pictures[j].source3}" media="(max-width:1440px)">
          <img class="img-stretch ${item[i].path} mb-n3"
            src="${pictures[j].img}"
            alt="imagen-de-${item[i].name}">
        </picture>`;
      }
      people += `
        <div class="${item[i].grid} mb-2">
          ${sources}
          <div class="u-relative mx-2 p-2 bg-${theme} text-white u-round-xl">
            <p class="leading-tight lead font-bold mb-1">${item[i].name}</p>
            <p class="leading-tight mb-0">${item[i].job}</p>
          </div>
        </div>`;
    }
    content.innerHTML = people;
  }
  function inviteSection (obj, group) {
    switch (group) {
      case "Invitadas":
        var content = document.getElementById("invite-data");
        var theme = "bg-white";
        var item = obj[ "Invitadas" ];
        break;
      case "Alianza":
        var content = document.getElementById("alliance-data");
        var theme = "bg-white";
        var item = obj[ "Alianza" ];
        default:
        break;
    }
    let brands = "";
    for (var i = 0; i < item.length; i++) {
      let sources = '';
      const pictures = item[i].media;
      for (let j = 0; j < pictures.length; j++) {
        sources +=`
        <picture>
          <source srcset="${pictures[j].source1}" media="(max-width:640px)">
          <source srcset="${pictures[j].source1}" media="(max-width:430px)">
          <source srcset="${pictures[j].source2}" media="(max-width:768px)">
          <source srcset="${pictures[j].source3}" media="(max-width:1280px)">
          <source srcset="${pictures[j].source3}" media="(max-width:1440px)">
          <img class="img-stretch ${theme} u-round-xl"
            src="${pictures[j].img}"
            alt="imagen-de-${item[i].alt}">
        </picture>`;
      }
      brands += `
        <div class="${item[i].grid}">
          ${sources}
        </div>`;
    }
    content.innerHTML = brands;
  }
  const owlOptions = {
    items: 1,
    margin: 16,
    autoplay: false,
    autoHeight: true,
    autoplayHoverPause: true,
    dots: true,
    smartSpeed: 450
  };
  function initCarousel($carousel) {
    if ($carousel.hasClass("owl-loaded")) {
      $carousel.trigger("destroy.owl.carousel");
      $carousel.removeClass("owl-loaded owl-hidden owl-drag");
      $carousel.find(".owl-stage-outer").children().unwrap();
    }
    $carousel.owlCarousel(owlOptions);
  }
  function teacherSection(obj, perGroup = 8) {
    const content = document.getElementById("teachers-data");
    const $carousel = $(content);
    const theme = "blue-900";
    const item = obj[ "Internacionales" ] || [];
    if ($carousel.hasClass("owl-loaded")) {
      $carousel.trigger("destroy.owl.carousel");
      $carousel.removeClass("owl-loaded owl-hidden owl-drag");
    }
    const cards = item.map((person) => {
      const sources = (person.media || []).map((pic) => `
      <picture>
        <source srcset="${pic.source1}" media="(max-width:430px)">
        <source srcset="${pic.source1}" media="(max-width:640px)">
        <source srcset="${pic.source2}" media="(max-width:768px)">
        <source srcset="${pic.source3}" media="(max-width:1280px)">
        <source srcset="${pic.source3}" media="(max-width:1440px)">
        <img class="img-stretch ${person.path} mb-n3"
          src="${pic.img}"
          alt="imagen-de-${person.name}">
          </picture>`).join("");
      return `
      <div class="${person.grid} u-relative mb-4">
        ${sources}
        <img style="width:80px" src="${person.flag}" class="img-strech bg-white p-1 u-round-full u-absolute u-top-0 u-left-0" alt="imagen-de-bandera-de-${person.country}">
        <div class="u-relative mx-2 p-2 bg-${theme} text-white u-round-xl">
          <p class="leading-tight lead font-bold mb-0">${person.name}</p>
        </div>
      </div>`;
    });
    let html = "";
    for (let i = 0; i < cards.length; i += perGroup) {
      html += `
      <div class="item">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 u-gap-2">
          ${cards.slice(i, i + perGroup).join("")}
        </div>
      </div>`;
    }
    content.innerHTML = html;
    $carousel.owlCarousel(owlOptions);
    $carousel.find("img").on("load", function () {
      $carousel.trigger("refresh.owl.carousel");
    });
  }
  function committeeSection(obj, type) {
    switch (type) {
      case "Nacionales":
        var content = document.getElementById("local-data");
        var item = obj[ "Nacionales" ];
        break;
        case "Comite":
        var content = document.getElementById("committee-data");
        var item = obj[ "Comite" ];
        default:
        break;
    }
    let local = "";
    for (var i = 0; i < item.length; i++) {
      local += `
      <div class="p-2">
        <p class="leading-tight font-bold mb-0">${item[i].name}</p>
        <p class="leading-tight font-bold mb-0">${item[i].last}</p>
      </div>`;
    }
    content.innerHTML = local;
  }
  function priceSection (obj, time) {
    const content = document.getElementById("price-data");
    const item = obj["Inscripciones"];
    let pricetable = "";
    for (var i = 0; i < item.length; i++) {
      const costList = item[i].cuotas;
      let cuotas = "";
      for (let j = 0; j < costList.length; j++) {
        cuotas +=`
          <div class="mb-2">
            <p class="leading-tight mb-0">${costList[j].details}</p>
            <p class="leading-tight text-xl font-semibold mb-0">${costList[j].cost}</p>
          </div>`;
      }
      pricetable += `
        <div class="md:col-6 lg:col-4">
          <div class="u-z-1 p-3 u-round-xl bg-white text-blue-900 u-shadow-xl mb-4">
            <h3 class="uppercase font-semibold leading-none text-teal-400">${item[i].category}</h3>
            ${cuotas}
          </div>
        </div>`;
      }
    content.innerHTML = pricetable;
  }
  function housingSection(obj) {
    var content = document.getElementById("housing-data");
    var item = obj["Hospedaje"];
    let cardContent = '';
    for (let i = 0; i < item.length; i++) {
      let sources = "";
      const pictures = item[i].media;
      for (let z = 0; z < pictures.length; z++) {
        sources +=`
        <picture>
          <source srcset="${pictures[z].source1}" media="(max-width:640px)">
          <source srcset="${pictures[z].source2}" media="(max-width:768px)">
          <source srcset="${pictures[z].source3}" media="(max-width:1280px)">
          <source srcset="${pictures[z].source3}" media="(max-width:1440px)">
          <img class="img-stretch" src="${pictures[z].img}" alt="imagen-de-${item[i].hotel}">
        </picture>`;
      }
      let iconList = "";
      const icons = item[i].amenidades;
      for (let j = 0; j < icons.length; j++) {
        iconList +=
        `<img title="${icons[j].title}" width="28px" class="img-strech u-inline mx-px" src="${icons[j].servicio}" alt="icono-de-amenidad-en-hotel">`;
      }
      let habitacion = "";
      const tarifas = item[i].tarifas;
      for (let k = 0; k < tarifas.length; k++) {
        
        const priceData = tarifas[k].price && tarifas[k].price.trim() !== '' 
        ? `<p class="text-xl mb-0 text-blue-500">${tarifas[k].price}</p>` : '';

        habitacion +=`
        <li class="p-1 bg-light sm:u-flex u-flex-row u-justify-space-around u-items-center">
          <p class="leading-tight m-0">${tarifas[k].room}</p>
          ${priceData}
        </li>`;
      }
      cardContent +=`
      <div class="u-relative">
        ${item[i].disabled}
        <div class="p-3 u-overflow-hidden bg-blue-100 u-round-xl mb-2 md:mb-0">
          <div class="p-1 bg-blue-900 text-white">
            <p class="text-xl font-semibold leading-tight m-0">${item[i].hotel}</p>
          </div>
          ${sources}
          <div class="p-1 bg-blue-900 text-white sm:u-flex u-flex-row u-justify-space-around u-items-center">
            <p class="m-0 font-semibold">Amenidades</p>
            <div class="sm:u-flex u-flex-row u-justify-center u-items-center">
              ${iconList}
            </div>
          </div>
          <ul class="no-bullets m-0 p-0">
            ${habitacion}
          </ul>
        </div>
      </div>`;
    }
    content.innerHTML = cardContent;
  }
  function contactSection(obj) {
    const content = document.getElementById("contact-data");
    const item = obj["Contacto"];
    let contact = "";
    for (var i = 0; i < item.length; i++) {
      const linkList = item[i].links;
      let contactList = "";
      for (let j = 0; j < linkList.length; j++) {
        contactList +=`
          <p class="leading-tight text-sm mb-0">
            <a href="${linkList[j].link}" class="text-blue-900">${linkList[j].txt}</a>
          </p>`;
      }
      const nameData = item[i].name && item[ i ].name.trim() !== ''
        ? `<p class="leading-tight mb-0">${item[i].name}</p>` : '';
      contact += `
      <div class="lg:u-flex u-flex-row u-justify-center u-items-flex-start u-gap-1">
        <img width="80px" class="img-strech u-center mb-2" src="${item[i].img}" alt="${item[i].brand}">
        <div class="p-2 u-flex-grow-1 bg-white text-blue-900 u-text-left u-round-xl">
          <p class="lead leading-tight font-bold mb-1">${item[i].area}</p>
          ${nameData}
          ${contactList}
        </div>
      </div>`;
    }
    content.innerHTML = contact;
  }
});