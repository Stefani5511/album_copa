import { initializeApp } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-app.js";

import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signInWithPopup,
    GoogleAuthProvider,
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/12.14.0/firebase-auth.js";

import {
    getFirestore,
    collection,
    addDoc,
    query,
    orderBy,
    onSnapshot
} from "https://www.gstatic.com/firebasejs/12.14.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyCyXWHau-o9wbCdJiB-ahcTNGF-Hpv1avM",
    authDomain: "albumcopa-dd574.firebaseapp.com",
    projectId: "albumcopa-dd574",
    storageBucket: "albumcopa-dd574.firebasestorage.app",
    messagingSenderId: "792424396954",
    appId: "1:792424396954:web:4774a6a8dfd356e51f4723"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const provider = new GoogleAuthProvider();

const authScreen = document.getElementById("auth-screen");

const dashboardScreen = document.getElementById("dashboard-screen");

const modal = document.getElementById("modal");

const cardsContainer = document.getElementById("cards-container");

const emailInput = document.getElementById("auth-email");

const senhaInput = document.getElementById("auth-senha");

onAuthStateChanged(auth, (user) => {

    if(user){

        authScreen.classList.add("hidden");
        dashboardScreen.classList.remove("hidden");

        document.getElementById(
            "user-display-name"
        ).textContent =
        `Você está logado como ${user.displayName || user.email}`;

        carregarFigurinhas();

    }else{

        authScreen.classList.remove("hidden");
        dashboardScreen.classList.add("hidden");

    }

});

document
.getElementById("btn-cadastro")
.addEventListener("click", async () => {

    const email = emailInput.value.trim();
    const senha = senhaInput.value.trim();

    if(!email || !senha){
        return alert("Preencha email e senha.");
    }

    try{

        await createUserWithEmailAndPassword(
            auth,
            email,
            senha
        );

        alert("Conta criada com sucesso!");

    }catch(error){

        alert(error.message);

    }

});

document
.getElementById("btn-login")
.addEventListener("click", async () => {

    const email = emailInput.value.trim();
    const senha = senhaInput.value.trim();

    if(!email || !senha){
        return alert("Preencha email e senha.");
    }

    try{

        await signInWithEmailAndPassword(
            auth,
            email,
            senha
        );

    }catch(error){

        alert(error.message);

    }

});

document
.getElementById("btn-google")
.addEventListener("click", async () => {

    try{

        await signInWithPopup(
            auth,
            provider
        );

    }catch(error){

        alert(error.message);

    }

});

document
.getElementById("btn-logout")
.addEventListener("click", () => {

    signOut(auth);

});

document
.getElementById("btn-abrir-modal")
.addEventListener("click", () => {

    modal.classList.remove("hidden");

});

document
.getElementById("btn-fechar")
.addEventListener("click", () => {

    modal.classList.add("hidden");

});

document
.getElementById("btn-salvar")
.addEventListener("click", async () => {

    const nome =
    document.getElementById(
        "figurinha-nome"
    ).value.trim();

    const numero =
    document.getElementById(
        "figurinha-numero"
    ).value.trim();

    const posicao =
    document.getElementById(
        "figurinha-posicao"
    ).value.trim();

    const selecao =
    document.getElementById(
        "figurinha-selecao"
    ).value;

    const imagem =
    document.getElementById(
        "figurinha-imagem"
    ).value.trim();

    if(
        !nome ||
        !numero ||
        !posicao ||
        !selecao ||
        !imagem
    ){
        return alert(
            "Preencha todos os campos."
        );
    }

    try{

        await addDoc(
            collection(db,"figurinhas"),
            {
                nome,
                numero,
                posicao,
                selecao,
                imagem
            }
        );

        document.getElementById("figurinha-nome").value = "";

        document.getElementById("figurinha-numero").value = "";

        document.getElementById("figurinha-posicao").value = "";

        document.getElementById("figurinha-selecao").selectedIndex = 0;

        document.getElementById("figurinha-imagem").value = "";

        modal.classList.add("hidden");

        alert("Figurinha adicionada!");

    }catch(error){

        alert(error.message);

    }

});

function carregarFigurinhas(){

    const q = query(
        collection(db,"figurinhas"),
        orderBy("nome")
    );

    onSnapshot(q,(snapshot)=>{

        cardsContainer.innerHTML = "";

        if(snapshot.empty){

            cardsContainer.innerHTML = `
                <div style="
                    text-align:center;
                    width:100%;
                    padding:50px;
                    color:white;
                ">
                    Nenhuma figurinha cadastrada.
                </div>
            `;

            return;
        }

        snapshot.forEach((doc)=>{

            const f = doc.data();

            const card =
            document.createElement("div");

            card.classList.add("card");

            card.innerHTML = `
                <img
                    src="${f.imagem}"
                    alt="${f.nome}"
                >

                <h3>${f.nome}</h3>

                <p>
                    <strong>Número:</strong>
                    ${f.numero}
                </p>

                <p>
                    <strong>Posição:</strong>
                    ${f.posicao}
                </p>

                <p>
                    <strong>País:</strong>
                    ${f.selecao}
                </p>
            `;

            cardsContainer.appendChild(card);
        });
    });
}