
function cargarHome() {

    const container = document.querySelector(".container");

    if (!container) return;

    const header = document.createElement("div");
    header.classList.add("header");

    const titulo = document.createElement("h1");
    titulo.classList.add("header-title");
    titulo.textContent = "Reliable, efficient delivery";

    const span = document.createElement("span");
    span.classList.add("header-title-ligth");
    span.textContent = "Powered by  Technology";

    const header_descripcion = document.createElement("p");
    header_descripcion.textContent = "Our Artificial Intelligence powered tools use millions of project data points to ensure that your project   is successful"

    const main = document.createElement("div");
    main.classList.add("main-grid");

    const card = document.createElement("div");
    card.classList.add("card");
    card.classList.add("card-1");

    const infoCard = document.createElement("div");
    infoCard.classList.add("info-principal");

    const tituloCard = document.createElement("h2");
    tituloCard.classList.add("titulo");
    tituloCard.textContent = "Team Builder";

    const descripcionCard = document.createElement("p");
    descripcionCard.textContent = "Scans our talent network to create the optimal team for your project";

    const contenedorImg = document.createElement("div");
    contenedorImg.classList.add("card-img");

    const imgProfile = document.createElement("img");
    imgProfile.setAttribute("src", "https://www.pngall.com/wp-content/uploads/5/Profile-Male-Transparent.png");
    imgProfile.setAttribute("alt", "IMAGEN DE PERFIL");

    const Supervisor = document.createElement("div");
    Supervisor.classList.add("card");
    Supervisor.classList.add("supervisor");

    const info_princ_sup = document.createElement("info-principal");

    const titulo_sup = document.createElement("h2");
    titulo_sup.classList.add("titulo")
    titulo_sup.textContent = "Supervisor";

    const p = document.createElement("p");
    p.textContent="Monitors activity to identify project roadblocks";

    const card_img_sup = document.createElement("div");
    card_img_sup.classList.add("card-img");

    const img_sup = document.createElement("img");
    img_sup.setAttribute("src", "https://www.pngall.com/wp-content/uploads/5/Profile-Male-Transparent.png");

    card_img_sup.append(img_sup);

    info_princ_sup.append(titulo_sup,p);

    Supervisor.append(info_princ_sup, card_img_sup);

    contenedorImg.append(imgProfile);

    infoCard.append(tituloCard, descripcionCard);

    card.append(infoCard, contenedorImg);

    main.append(card, Supervisor);

    titulo.append(span);

    header.append(titulo, header_descripcion);

    container.append(header, main);

}
cargarHome();


