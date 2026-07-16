async function cargarLayout() {

    const navbar = await fetch("components/navbar.html");
    document.getElementById("navbar").innerHTML = await navbar.text();

    const footer = await fetch("components/footer.html");
    document.getElementById("footer").innerHTML = await footer.text();

}

cargarLayout();