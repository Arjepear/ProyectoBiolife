
// EFECTO DE TARJETAS GIRATORIAS

document.querySelectorAll('.card-destacada').forEach(card => {

    function voltearTarjeta() {
        const estaVolteada = card.classList.toggle('volteada');

        card.setAttribute('aria-pressed', String(estaVolteada));
    }

    // Voltear al hacer clic
    card.addEventListener('click', voltearTarjeta);

    // Permitir voltear usando Enter o barra espaciadora
    card.addEventListener('keydown', event => {

        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            voltearTarjeta();
        }

    });

});
