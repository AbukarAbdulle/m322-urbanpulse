const form = document.getElementById("registerForm");
const vorname = document.getElementById("vorname");
const email = document.getElementById("email");
const passwort = document.getElementById("passwort");
const passwort2 = document.getElementById("passwort2");
const agb = document.getElementById("agb");
const banner = document.getElementById("successBanner");
const strengthFill = document.getElementById("strengthFill");
const strengthText = document.getElementById("strengthText");

// Zeigt eine Fehlermeldung unter dem Feld an oder entfernt sie
function setError(input, message) {
  const errorElement = document.getElementById(input.id + "-error");
  errorElement.textContent = message;

  if (message === "") {
    input.classList.remove("invalid");
    input.setAttribute("aria-invalid", "false");
  } else {
    input.classList.add("invalid");
    input.setAttribute("aria-invalid", "true");
  }
}

// ---------- Prüfregeln pro Feld ----------
// Jede Funktion gibt true zurück, wenn das Feld gültig ist

function checkVorname() {
  const value = vorname.value.trim();
  if (value === "") {
    setError(vorname, "Bitte geben Sie Ihren Vornamen ein.");
    return false;
  }
  if (value.length < 2) {
    setError(vorname, "Ihr Vorname braucht mindestens 2 Zeichen.");
    return false;
  }
  setError(vorname, "");
  return true;
}

function checkEmail() {
  const value = email.value.trim();
  // einfache Prüfung: Text@Text.Endung, ohne Leerzeichen
  const pattern = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
  if (value === "") {
    setError(email, "Bitte geben Sie Ihre E-Mail-Adresse ein.");
    return false;
  }
  if (!pattern.test(value)) {
    setError(email, "Diese E-Mail-Adresse scheint unvollständig zu sein, z. B. name@firma.ch");
    return false;
  }
  setError(email, "");
  return true;
}

function checkPasswort() {
  const value = passwort.value;
  if (value === "") {
    setError(passwort, "Bitte wählen Sie ein Passwort.");
    return false;
  }
  if (value.length < 8) {
    setError(passwort, "Ihr Passwort braucht mindestens 8 Zeichen.");
    return false;
  }
  if (!/[0-9]/.test(value)) {
    setError(passwort, "Bitte fügen Sie mindestens eine Zahl hinzu.");
    return false;
  }
  setError(passwort, "");
  return true;
}

function checkPasswort2() {
  if (passwort2.value === "") {
    setError(passwort2, "Bitte geben Sie Ihr Passwort noch einmal ein.");
    return false;
  }
  if (passwort2.value !== passwort.value) {
    setError(passwort2, "Die beiden Passwörter stimmen nicht überein.");
    return false;
  }
  setError(passwort2, "");
  return true;
}

function checkAgb() {
  if (!agb.checked) {
    setError(agb, "Bitte akzeptieren Sie die Nutzungsbedingungen, um fortzufahren.");
    return false;
  }
  setError(agb, "");
  return true;
}

// ---------- Passwort-Stärke ----------
// Pro erfüllter Regel gibt es einen Punkt
function updateStrength() {
  const value = passwort.value;
  let points = 0;

  if (value.length >= 8) points++;
  if (value.length >= 12) points++;
  if (/[0-9]/.test(value)) points++;
  if (/[a-z]/.test(value) && /[A-Z]/.test(value)) points++;
  if (/[^a-zA-Z0-9]/.test(value)) points++; // Sonderzeichen

  strengthFill.className = "strength-fill";

  if (value === "") {
    strengthText.textContent = "";
  } else if (points <= 2) {
    strengthFill.classList.add("weak");
    strengthText.textContent = "Schwach";
  } else if (points <= 3) {
    strengthFill.classList.add("medium");
    strengthText.textContent = "Mittel";
  } else {
    strengthFill.classList.add("strong");
    strengthText.textContent = "Stark";
  }
}

// ---------- Sofortige Prüfung ----------
// Beim Verlassen eines Feldes (blur) wird es geprüft
vorname.addEventListener("blur", checkVorname);
email.addEventListener("blur", checkEmail);
passwort.addEventListener("blur", checkPasswort);
passwort2.addEventListener("blur", checkPasswort2);
agb.addEventListener("change", checkAgb);

// Stärke bei jeder Eingabe aktualisieren
passwort.addEventListener("input", function () {
  updateStrength();
  banner.hidden = true;
  // falls schon etwas im Bestätigungsfeld steht, erneut vergleichen
  if (passwort2.value !== "") {
    checkPasswort2();
  }
});

// ---------- Absenden ----------
form.addEventListener("submit", function (event) {
  event.preventDefault(); // Seite nicht neu laden

  // alle Felder prüfen (nicht nach dem ersten Fehler abbrechen)
  const ok1 = checkVorname();
  const ok2 = checkEmail();
  const ok3 = checkPasswort();
  const ok4 = checkPasswort2();
  const ok5 = checkAgb();

  if (ok1 && ok2 && ok3 && ok4 && ok5) {
    banner.hidden = false;   // grünen Banner zeigen
    form.reset();            // Formular zurücksetzen
    updateStrength();        // Stärke-Anzeige leeren
  } else {
    banner.hidden = true;
    // Fokus auf das erste fehlerhafte Feld setzen
    const firstInvalid = form.querySelector(".invalid");
    if (firstInvalid) {
      firstInvalid.focus();
    }
  }
});
