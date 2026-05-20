const anaButon = document.getElementById('bilgiButonu');
if (anaButon) {
    anaButon.addEventListener('click', function() {
        alert('Koleksiyon alanına yönlendiriliyorsunuz!');
    });
}

const form = document.getElementById('mesajFormu');
if (form) {
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        alert('Mesajınız başarıyla alındı! Cüneyit AYHAN en kısa sürede dönüş yapacaktır.');
        form.reset();
    });
}