function toggleDayNight(mode) {
    if (mode === 'day') {
        document.body.style.backgroundColor = '#87CEFA'; // Gündiz reňki
        document.body.style.color = '#000'; // Gündiz ýazgy reňki
    } else if (mode === 'night') {
        document.body.style.backgroundColor = '#2c3e50'; // Gije reňki
        document.body.style.color = '#fff'; // Gije ýazgy reňki
    }
}

window.onload = function() {
    // Suratlaryň başlangyç ýagdaýlaryny kesgitleýäris
    const gunImage = document.querySelector('.day-night-img[alt="Gün"]');
    const ayImage = document.querySelector('.day-night-img[alt="Aý"]');

    const gunPosition = {
        left: gunImage.offsetLeft,
        top: gunImage.offsetTop
    };

    const ayPosition = {
        left: ayImage.offsetLeft,
        top: ayImage.offsetTop
    };

    // Suratlaryň ýerini belli bir derejede saklaýar
    window.addEventListener('scroll', function() {
        gunImage.style.left = `${gunPosition.left}px`;
        gunImage.style.top = `${gunPosition.top}px`;
        ayImage.style.left = `${ayPosition.left}px`;
        ayImage.style.top = `${ayPosition.top}px`;
    });

    // Animasiýany açmak üçin 'active' klassyny goşýarys
    var images = document.querySelectorAll('.header-img');
    images.forEach(function(img, index) {
        setTimeout(function() {
            img.classList.add('active'); // Animasiýa klassyny goşmak
        }, index * 1000); // Her bir surata 1000 milisekund aralygy bilen animasiýa berilýär
    });
};
