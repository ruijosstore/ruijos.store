(function () {

    const openButton = document.querySelector('.btShowDetails');
    const detailsMovil = document.querySelector('.activeProductTexts');
    const close_movilDetails = document.querySelector('.btMovilDetails_close');
    const btDetailsClose = document.querySelector('.btMovilDetails_close');

    /*openButton.addEventListener('click', () => {
        menu.classList.add('productDetails_movil--show');
        // alert('Clic sobre Menu Hamburguesa');
    });*/

    openButton.addEventListener('click', () => {
        detailsMovil.classList.add('productDetails_movil_show');
        detailsMovil.classList.remove('productDetails_movil');

        btDetailsClose.classList.add('btMovilDetails_close_show');


        // alert('Clic sobre Menu Hamburguesa');
    });

    close_movilDetails.addEventListener('click', () => {
        detailsMovil.classList.remove('productDetails_movil_show');
        detailsMovil.classList.add('productDetails_movil');

        btDetailsClose.classList.add('btMovilDetails_close_hide');
        btDetailsClose.classList.remove('btMovilDetails_close_show');
    });

})();