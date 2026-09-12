const loginView = document.getElementById("loginView");
const registerView = document.getElementById("registerView");
const dashboardView = document.getElementById("dashboardView");


const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");


const showRegisterBtn =
    document.getElementById("showRegisterBtn");

const showLoginBtn =
    document.getElementById("showLoginBtn");

const logoutBtn =
    document.getElementById("logoutBtn");


const loginError =
    document.getElementById("loginError");

const registerError =
    document.getElementById("registerError");

const registerSuccess =
    document.getElementById("registerSuccess");


const dashboardUser =
    document.getElementById("dashboardUser");




const USERS_KEY = "oasisAuthUsers";
const SESSION_KEY = "oasisAuthSession";




function getUsers() {

    return JSON.parse(
        localStorage.getItem(USERS_KEY)
    ) || [];

}




function saveUsers(users) {

    localStorage.setItem(
        USERS_KEY,
        JSON.stringify(users)
    );

}




function bufferToHex(buffer) {

    return Array.from(
        new Uint8Array(buffer)
    )
        .map(byte =>
            byte.toString(16).padStart(2, "0")
        )
        .join("");

}




async function hashPassword(password) {

    const encoder = new TextEncoder();

    const data = encoder.encode(password);

    const hashBuffer =
        await crypto.subtle.digest(
            "SHA-256",
            data
        );

    return bufferToHex(hashBuffer);

}




function showLogin() {

    loginView.classList.remove("hidden");

    registerView.classList.add("hidden");

    dashboardView.classList.add("hidden");

    loginError.textContent = "";

    window.location.hash = "login";

}




function showRegister() {

    loginView.classList.add("hidden");

    registerView.classList.remove("hidden");

    dashboardView.classList.add("hidden");

    registerError.textContent = "";

    registerSuccess.textContent = "";

    window.location.hash = "register";

}




function showDashboard(username) {

    loginView.classList.add("hidden");

    registerView.classList.add("hidden");

    dashboardView.classList.remove("hidden");

    dashboardUser.textContent = username;

    window.location.hash = "dashboard";

}




function isValidPassword(password) {

    const minimumLength = password.length >= 8;

    const containsNumber = /\d/.test(password);

    return minimumLength && containsNumber;

}




function isValidEmail(email) {

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

}




registerForm.addEventListener(
    "submit",
    async function (event) {

        event.preventDefault();


        registerError.textContent = "";
        registerSuccess.textContent = "";


        const username =
            document
                .getElementById("registerUsername")
                .value
                .trim();

        const email =
            document
                .getElementById("registerEmail")
                .value
                .trim()
                .toLowerCase();

        const password =
            document
                .getElementById("registerPassword")
                .value;


        

        if (
            username === "" ||
            email === "" ||
            password === ""
        ) {

            registerError.textContent =
                "Please fill in all fields.";

            return;

        }


       

        if (username.length < 3) {

            registerError.textContent =
                "Username must contain at least 3 characters.";

            return;

        }


        

        if (!isValidEmail(email)) {

            registerError.textContent =
                "Please enter a valid email address.";

            return;

        }


        

        if (!isValidPassword(password)) {

            registerError.textContent =
                "Password must contain at least 8 characters and 1 number.";

            return;

        }


        const users = getUsers();


        

        const duplicateUser =
            users.some(user =>
                user.username.toLowerCase() ===
                    username.toLowerCase() ||

                user.email.toLowerCase() ===
                    email.toLowerCase()
            );


        if (duplicateUser) {

            registerError.textContent =
                "An account with these details already exists.";

            return;

        }


       

        const passwordHash =
            await hashPassword(password);


      

        const newUser = {

            id: Date.now(),

            username: username,

            email: email,

            passwordHash: passwordHash

        };


        users.push(newUser);

        saveUsers(users);


        registerForm.reset();


        registerSuccess.textContent =
            "Registration successful. You can now log in.";

    }
);




loginForm.addEventListener(
    "submit",
    async function (event) {

        event.preventDefault();


        loginError.textContent = "";


        const identifier =
            document
                .getElementById("loginIdentifier")
                .value
                .trim();

        const password =
            document
                .getElementById("loginPassword")
                .value;


        /

        if (
            identifier === "" ||
            password === ""
        ) {

            loginError.textContent =
                "Please enter your login details.";

            return;

        }


        const users = getUsers();


    

        const passwordHash =
            await hashPassword(password);


       

        const user =
            users.find(
                storedUser =>

                    (
                        storedUser.username.toLowerCase() ===
                        identifier.toLowerCase() ||

                        storedUser.email.toLowerCase() ===
                        identifier.toLowerCase()
                    )

                    &&

                    storedUser.passwordHash ===
                    passwordHash
            );


        

        if (!user) {

            loginError.textContent =
                "Invalid username/email or password.";

            return;

        }


       

        const session = {

            userId: user.id,

            username: user.username,

            loginTime: new Date().toISOString()

        };


        localStorage.setItem(
            SESSION_KEY,
            JSON.stringify(session)
        );


        loginForm.reset();


        showDashboard(user.username);

    }
);




logoutBtn.addEventListener(
    "click",
    function () {

        localStorage.removeItem(SESSION_KEY);

        showLogin();

    }
);




showRegisterBtn.addEventListener(
    "click",
    showRegister
);




showLoginBtn.addEventListener(
    "click",
    showLogin
);




function handleRoute() {

    const session =
        JSON.parse(
            localStorage.getItem(SESSION_KEY)
        );


    const currentHash =
        window.location.hash;


    

    if (currentHash === "#dashboard") {

        if (session) {

            showDashboard(session.username);

        } else {

            showLogin();

        }

        return;

    }


    if (currentHash === "#register") {

        showRegister();

        return;

    }


    showLogin();

}




window.addEventListener(
    "hashchange",
    handleRoute
);




handleRoute();