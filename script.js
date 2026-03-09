const rubrik_ruta = document.querySelector("#rubrik");
const text_ruta = document.querySelector("#text");
const main = document.querySelector("main");
let array = [];
const nyckel = "artickel";

function add_text() {
    let artickel = {
        rubrik: rubrik_ruta.value,
        text: text_ruta.value
    };
    array.push(artickel);
    localStorage.setItem(nyckel, JSON.stringify(array));
    readArray();
}

function readArray() {
    main.innerHTML = "";
    for (let i = 0; i < array.length; i++) {
        let article = document.createElement("article");
        let h2 = document.createElement("h2");
        h2.textContent = array[i].rubrik;
        let p = document.createElement("p");
        p.textContent = array[i].text;
        article.appendChild(h2);
        article.appendChild(p);
        main.appendChild(article);
    }
}

function read_from_ls() {
    const saved = localStorage.getItem(nyckel);
    if (saved) {
        array = JSON.parse(saved);
        readArray();
    }
}
function remove_latest() {
    array.pop();
    readArray();
    localStorage.setItem(nyckel, JSON.stringify(array))
}