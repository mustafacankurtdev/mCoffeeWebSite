window.addEventListener("DOMContentLoaded", () => {
    let turkishTr = document.querySelector(".btn-row-tuskish");
    let englishEn = document.querySelector(".btn-row-english");

    let rowLists = document.querySelectorAll(".row-list a");

    let trClick = "click"; let enClick = "click";
    let tr = 2;

    let intervalEn;
    let intervalEnSpeed = 1000;
    let intervalİdx = 0;

    // c# Kullanılacak(async/await)
    let translateEn = ["Product", "Our Products"];
    let translateTr = ["Ürünler", "Ürünlerimiz"];

    let homebtnSec = document.getElementById("button-btn-home");
    let productsSecTitle = document.getElementById("products-title");


    function infoUser() {
        console.info("Her Şey Yolunda!");
    }
    function alertUser() {
        console.error("Bir Sorun Var!");
    }

    englishEn.addEventListener(enClick, convertEn);
    function convertEn() {
        rowLists.forEach((links, idx) => {
            if (idx == 0) {
                links.textContent = "Home";
            }
            else if (idx == 1) {
                links.textContent = "About Us";
            }
            else if (idx == 2) {
                links.textContent = "Contact";
            }
            else if (idx == 3) {
                links.textContent = "Products";
            }
        });

        homebtnSec.textContent = translateEn[0];
        productsSecTitle.textContent = translateEn[1];
    }

    turkishTr.addEventListener(trClick, convertTr);
    function convertTr() {
        if (tr == 2) {
            rowLists.forEach((links, idx) => {
                if (idx == 0) {
                    links.textContent = "Anasayfa";
                }
                else if (idx == 1) {
                    links.textContent = "Hakkımızda";
                }
                else if (idx == 2) {
                    links.textContent = "İletişim";
                }
                else if (idx == 3) {
                    links.textContent = "Ürünler";
                }
            });
            if (tr) {
                console.log("Zaten Türkçe!");
            }
        }

        homebtnSec.textContent = translateTr[0];
        productsSecTitle.textContent = translateTr[1];
    }

    let bannerTr = document.querySelector(".bnr");
    let titleBanner = document.getElementById("title-bnr");

    function bannerTR(name) {
        bannerTr.classList.add("bannerStyle");
    }


    let timeScreen = document.querySelector(".time");

    function timeUpdate() {
        let nowDate = new Date();
        timeScreen.textContent = nowDate.toLocaleTimeString('tr-TR', {
            hour:"2-digit",
            minute:"2-digit"
        });
        if(nowDate.getMinutes == 12){
            window.console.log(
                "12 Dakika Oldu!"
            );
        }
        // if(nowDate.getTime == 12){
        //     window.alert("12 Oldu");
        // }
        
    }
    
    setInterval(timeUpdate,1000);



});