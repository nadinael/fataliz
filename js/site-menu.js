class SiteMenu extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
        <nav class="navbar navbar-expand fg-white bg-color rounded-pill position-fixed top-0 start-50 translate-middle-x mt-3 shadow"
        style="z-index: 1050; min-width: 300px; max-width: 700px;">
        <div class="container-fluid">

            <ul class="navbar-nav d-flex flex-row flex-wrap justify-content-center w-100">
                <li class="nav-item ">
                    <a class="nav-link fg-white" aria-current="page" href="./index.html">Início</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link fg-white" href="./biografia.html">Bio</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link fg-white" href="#">Formação</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link fg-white" href="./acervo.html">Acervo Acadêmico</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link fg-white"  href="#">Portfólio</a>
                </li>
            </ul>

        </div>
    </nav>`;
    }
}

customElements.define("site-menu", SiteMenu);