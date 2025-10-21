const wybórWydarzenia = document.getElementById("wydarzenie");
const wybórDaty = document.getElementById("data");
const wynik = document.getElementById("wynik");
const przycisk = document.getElementById("oblicz");
const przyciskKalendarz = document.getElementById("toggleKalendarz");

wydarzenia.forEach((wydarzenie) => {
  const opcja = document.createElement("option");
  opcja.value = wydarzenie.data;
  opcja.textContent = wydarzenie.nazwa;
  wybórWydarzenia.appendChild(opcja);
});

wybórDaty.value = wydarzenia[0].data;

przycisk.addEventListener("click", () => {
  const dzisiaj = new Date();
  const wybranaData = new Date(wybórDaty.value);
  const różnicaCzasu = wybranaData - dzisiaj;
  const dni = Math.ceil(różnicaCzasu / (1000 * 60 * 60 * 24));

  if (dni >= 0) {
    wynik.textContent = `Do egzaminu pozostało ${dni} dni.`;
  } else {
    wynik.textContent = `Egzamin już się odbył.`;
  }
});

wybórWydarzenia.addEventListener("change", (e) => {
  wybórDaty.value = e.target.value;
});

przyciskKalendarz.addEventListener("click", () => {
    if (wybórDaty.style.display === "none") {
      wybórDaty.style.display = "inline-block";
      przyciskKalendarz.textContent = "Ukryj kalendarz";
    } else {
      wybórDaty.style.display = "none";
      przyciskKalendarz.textContent = "Pokaż kalendarz";
    }
  });
