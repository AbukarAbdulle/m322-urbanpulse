const form = document.getElementById("bookingForm");
const kurs = document.getElementById("kurs");
const datum = document.getElementById("datum");
const zeit = document.getElementById("zeit");
const banner = document.getElementById("successBanner");

// Frühestes Datum = heute (vergangene Tage nicht wählbar)
const heute = new Date().toISOString().slice(0, 10);
datum.min = heute;

function setError(element, errorId, message) {
  document.getElementById(errorId).textContent = message;
  if (message === "") {
    element.classList.remove("invalid");
    element.setAttribute("aria-invalid", "false");
  } else {
    element.classList.add("invalid");
    element.setAttribute("aria-invalid", "true");
  }
}

function checkKurs() {
  if (kurs.value === "") {
    setError(kurs, "kurs-error", "Bitte wählen Sie einen Kurs.");
    return false;
  }
  setError(kurs, "kurs-error", "");
  return true;
}

function checkDatum() {
  if (datum.value === "") {
    setError(datum, "datum-error", "Bitte wählen Sie ein Datum.");
    return false;
  }
  if (datum.value < heute) {
    setError(datum, "datum-error", "Dieses Datum liegt in der Vergangenheit.");
    return false;
  }
  setError(datum, "datum-error", "");
  return true;
}

function checkZeit() {
  if (zeit.value === "") {
    setError(zeit, "zeit-error", "Bitte wählen Sie eine Uhrzeit.");
    return false;
  }
  setError(zeit, "zeit-error", "");
  return true;
}

function checkTrainer() {
  const gewaehlt = form.querySelector('input[name="trainer"]:checked');
  const gruppe = form.querySelector("fieldset");
  if (gewaehlt === null) {
    setError(gruppe, "trainer-error", "Bitte wählen Sie eine Trainerin oder einen Trainer.");
    return false;
  }
  setError(gruppe, "trainer-error", "");
  return true;
}

// Inline-Validierung: sofort nach der Auswahl prüfen
kurs.addEventListener("change", checkKurs);
datum.addEventListener("change", checkDatum);
zeit.addEventListener("change", checkZeit);
form.querySelectorAll('input[name="trainer"]').forEach(function (radio) {
  radio.addEventListener("change", checkTrainer);
});

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const ok = [checkKurs(), checkDatum(), checkZeit(), checkTrainer()];

  if (ok.every(Boolean)) {
    // Datum schön formatieren (TT.MM.JJJJ)
    const teile = datum.value.split("-");
    const datumText = teile[2] + "." + teile[1] + "." + teile[0];
    const kursText = kurs.options[kurs.selectedIndex].text;

    banner.textContent = "Gebucht! " + kursText + " am " + datumText + " um " + zeit.value +
      " Uhr. Die Bestätigung kommt per E-Mail.";
    banner.hidden = false;
    banner.focus(); // Fokus auf Meldung, damit sie gesehen und vorgelesen wird
    form.reset();
  } else {
    banner.hidden = true;
    const erster = form.querySelector(".invalid");
    if (erster.tagName === "FIELDSET") {
      erster.querySelector("input").focus();
    } else {
      erster.focus();
    }
  }
});
