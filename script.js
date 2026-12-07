const form = document.querySelector("#contact-form");

const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const subjectInput = document.querySelector("#subject");
const messageInput = document.querySelector("#message");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const subjectError = document.querySelector("#subject-error");
const messageError = document.querySelector("#message-error");

form.addEventListener("submit", (event) => {

    event.preventDefault();

    let valid = true;

    nameError.textContent = "";
    emailError.textContent = "";
    subjectError.textContent = "";
    messageError.textContent = "";

    if (nameInput.value.trim() === "") {
        nameError.textContent = "Name is required.";
        valid = false;
    }

    if (emailInput.value.trim() === "") {
        emailError.textContent = "Email is required.";
        valid = false;
    }

    if (subjectInput.value.trim() === "") {
        subjectError.textContent = "Subject is required.";
        valid = false;
    }

    if (messageInput.value.trim() === "") {
        messageError.textContent = "Message is required.";
        valid = false;
    }

    if (
        emailInput.value.trim() !== "" &&
        !emailInput.value.includes("@")
    ) {
        emailError.textContent =
            "Email must contain @";
        valid = false;
    }

    if (valid) {
        alert("Form submitted successfully!");
    }
});

emailInput.addEventListener("input", () => {

    if (emailInput.value.includes("@")) {
        emailError.textContent = "";
    }
});

const loadJokeBtn =
    document.querySelector("#load-joke");

const apiResult =
    document.querySelector("#api-result");

loadJokeBtn.addEventListener("click", () => {

    fetch("https://official-joke-api.appspot.com/random_joke")

        .then(response => {

            if (!response.ok) {
                throw new Error("API error");
            }

            return response.json();
        })

        .then(data => {

            apiResult.innerHTML = `
                <h3>Random Joke</h3>
                <p>${data.setup}</p>
                <p><strong>${data.punchline}</strong></p>
            `;
        })

        .catch(() => {

            apiResult.textContent =
                "Unable to load joke.";
        });
});
