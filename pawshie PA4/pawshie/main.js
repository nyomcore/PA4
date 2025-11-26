// Banner animado con jQuery
        $(document).ready(function() {
            let currentSlide = 0;
            const slides = $('.banner img');
            const totalSlides = slides.length;

            function nextSlide() {
                slides.eq(currentSlide).removeClass('active');
                currentSlide = (currentSlide + 1) % totalSlides;
                slides.eq(currentSlide).addClass('active');
            }

            setInterval(nextSlide, 3000);

            // Manejo del formulario
            $('#registroForm').submit(function(e) {
                e.preventDefault();
                const nombre = $('#nombre').val();
                const email = $('#email').val();
                alert(`¡Gracias por registrarte, ${nombre}! Te contactaremos a ${email}`);
                this.reset();
            });
        });