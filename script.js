/* =============================================================
   Cyber Toolkit - script.js
   CSE211 Web Programming project
   1. Small helpers
   2. Password generator
   3. Strength checker
   4. Caesar cipher
   5. Contact form
   6. Start the page
   ============================================================= */

/* ---------- 1. Small helpers ---------- */

function byId(id) {
    return document.getElementById(id);
}

function randomIndex(max) {
    return Math.floor(Math.random() * max);
}

/* ---------- 2. Password generator ---------- */

var LOWER = "abcdefghijklmnopqrstuvwxyz";
var UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
var DIGITS = "0123456789";
var SYMBOLS = "!@#$%^&*()-_=+?";

function allowedCharacters() {
    var set = LOWER;

    if (byId("useUpper").checked) {
        set = set + UPPER;
    }
    if (byId("useNumbers").checked) {
        set = set + DIGITS;
    }
    if (byId("useSymbols").checked) {
        set = set + SYMBOLS;
    }

    return set;
}

function makePassword(length, characters) {
    var password = "";
    var i = 0;

    while (i < length) {
        password = password + characters.charAt(randomIndex(characters.length));
        i = i + 1;
    }

    return password;
}

function showLength() {
    byId("lengthValue").textContent = byId("length").value;
}

function generatePassword(event) {
    event.preventDefault();

    var length = Number(byId("length").value);
    var characters = allowedCharacters();
    var password = makePassword(length, characters);

    byId("generatedPassword").textContent = password;
    byId("generatorHint").textContent =
        "Length " + length + ", chosen from " + characters.length + " possible characters.";
}

/* ---------- 3. Strength checker ---------- */

function hasDigit(text) {
    var i = 0;
    while (i < text.length) {
        var letter = text.charAt(i);
        if (letter >= "0" && letter <= "9") {
            return true;
        }
        i = i + 1;
    }
    return false;
}

function hasUpperCase(text) {
    var i = 0;
    while (i < text.length) {
        var letter = text.charAt(i);
        if (letter >= "A" && letter <= "Z") {
            return true;
        }
        i = i + 1;
    }
    return false;
}

function hasLowerCase(text) {
    var i = 0;
    while (i < text.length) {
        var letter = text.charAt(i);
        if (letter >= "a" && letter <= "z") {
            return true;
        }
        i = i + 1;
    }
    return false;
}

function hasSymbol(text) {
    var i = 0;
    while (i < text.length) {
        var letter = text.charAt(i);
        var isLetter = (letter >= "a" && letter <= "z") ||
                       (letter >= "A" && letter <= "Z") ||
                       (letter >= "0" && letter <= "9") ||
                       letter === " ";
        if (isLetter === false) {
            return true;
        }
        i = i + 1;
    }
    return false;
}

function scorePassword(password) {
    var score = 0;

    if (password.length >= 8) {
        score = score + 1;
    }
    if (password.length >= 12) {
        score = score + 1;
    }
    if (hasLowerCase(password) && hasUpperCase(password)) {
        score = score + 1;
    }
    if (hasDigit(password)) {
        score = score + 1;
    }
    if (hasSymbol(password)) {
        score = score + 1;
    }

    return score;
}

function adviceFor(password, score) {
    if (password.length === 0) {
        return "Start typing to see the score.";
    }
    if (password.length < 8) {
        return "Too short. Use at least 12 characters.";
    }
    if (score < 3) {
        return "Add capital letters, numbers and symbols.";
    }
    if (score < 5) {
        return "Good, but one more type of character would make it stronger.";
    }
    return "Strong password. Keep it private and never reuse it.";
}

function updateStrength() {
    var password = byId("passwordCheck").value;
    var score = scorePassword(password);
    var bar = byId("meterBar");

    bar.style.width = (score * 20) + "%";

    if (score <= 2) {
        bar.style.backgroundColor = "#ff2d95";
    } else if (score <= 3) {
        bar.style.backgroundColor = "#ffa62d";
    } else {
        bar.style.backgroundColor = "#9dff5a";
    }

    byId("scoreText").textContent = "Score: " + score + " / 5";
    byId("scoreHint").textContent = adviceFor(password, score);
}

/* ---------- 4. Caesar cipher ---------- */

function shiftLetter(letter, shift) {
    var code = letter.charCodeAt(0);

    if (code >= 65 && code <= 90) {
        return String.fromCharCode(((code - 65 + shift) % 26 + 26) % 26 + 65);
    }
    if (code >= 97 && code <= 122) {
        return String.fromCharCode(((code - 97 + shift) % 26 + 26) % 26 + 97);
    }

    return letter;
}

function caesar(text, shift) {
    var result = "";
    var i = 0;

    while (i < text.length) {
        result = result + shiftLetter(text.charAt(i), shift);
        i = i + 1;
    }

    return result;
}

function runCipher(direction) {
    var text = byId("cipherText").value;
    var shift = Number(byId("shift").value);

    if (text.length === 0) {
        byId("cipherResult").textContent = "Type a message first.";
        return;
    }
    if (shift < 1 || shift > 25) {
        byId("cipherResult").textContent = "The shift must be between 1 and 25.";
        return;
    }

    if (direction === "encode") {
        byId("cipherResult").textContent = caesar(text, shift);
    } else {
        byId("cipherResult").textContent = caesar(text, -shift);
    }
}

/* ---------- 5. Contact form ---------- */

function looksLikeEmail(text) {
    var at = text.indexOf("@");
    var dot = text.lastIndexOf(".");

    if (at < 1) {
        return false;
    }
    if (dot < at + 2) {
        return false;
    }
    if (dot === text.length - 1) {
        return false;
    }

    return true;
}

function checkContactForm(event) {
    event.preventDefault();

    var name = byId("visitorName").value;
    var email = byId("visitorEmail").value;
    var message = byId("visitorMessage").value;
    var answer = byId("contactResult");

    if (name.length < 2) {
        answer.textContent = "Please write your name.";
        return;
    }
    if (looksLikeEmail(email) === false) {
        answer.textContent = "That email does not look right. Example: name@example.com";
        return;
    }
    if (message.length < 5) {
        answer.textContent = "Please write a longer message.";
        return;
    }

    answer.textContent = "Thank you, " + name + ". Your message is ready to send.";
}

/* ---------- 6. Start the page ---------- */

function startPage() {
    if (byId("generatorForm") !== null) {
        byId("length").addEventListener("input", showLength);
        byId("generatorForm").addEventListener("submit", generatePassword);
        showLength();
        generatePassword(new Event("submit"));
    }

    if (byId("passwordCheck") !== null) {
        byId("passwordCheck").addEventListener("input", updateStrength);
        updateStrength();
    }

    if (byId("encodeBtn") !== null) {
        byId("encodeBtn").addEventListener("click", function () {
            runCipher("encode");
        });
        byId("decodeBtn").addEventListener("click", function () {
            runCipher("decode");
        });
    }

    if (byId("contactForm") !== null) {
        byId("contactForm").addEventListener("submit", checkContactForm);
    }
}

window.addEventListener("load", startPage);
