const API_URL = "https://vaccination-backend-ccqg.onrender.com";


/* =========================
   LOGIN
   ========================= */

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;

        try {

            const response = await fetch(`${API_URL}/login`, {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    email,
                    password
                })
            });

            const result = await response.json();

            if (!response.ok) {
                alert(result.message);
                return;
            }

            // Store JWT
            localStorage.setItem("token", result.token);

            // Store user information
            localStorage.setItem(
                "user",
                JSON.stringify(result.user)
            );

            alert("Login successful!");

            window.location.href = "index.html";

        } catch (error) {

            alert("Unable to connect to server.");

        }

    });
}


/* =========================
   REGISTER
   ========================= */

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const name =
            document.getElementById("registerName").value.trim();

        const email =
            document.getElementById("registerEmail").value.trim();

        const password =
            document.getElementById("registerPassword").value;

        const confirmPassword =
            document.getElementById("confirmPassword").value;


        if (password !== confirmPassword) {

            alert("Passwords do not match.");

            return;
        }


        try {

            const response = await fetch(`${API_URL}/register`, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    name,
                    email,
                    password
                })

            });


            const result = await response.json();


            if (!response.ok) {

                alert(result.message);

                return;
            }


            alert("Registration successful!");

            window.location.href = "login.html";


        } catch (error) {

            alert("Unable to connect to server.");

        }

    });
}
/* =========================
   CLEAR LOGIN FIELDS
   ========================= */

window.addEventListener("pageshow", function () {
    const loginForm = document.getElementById("loginForm");

    if (loginForm) {
        loginForm.reset();
    }
});