const form = document.getElementById("setupForm");
const list = document.getElementById("setupList");

document.addEventListener("DOMContentLoaded", loadSetups);

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const setup = {
        carName: document.getElementById("carName").value.trim(),
        category: document.getElementById("category").value,
        engine: document.getElementById("engine").value,
        suspension: document.getElementById("suspension").value,
        transmission: document.getElementById("transmission").value,
        tires: document.getElementById("tires").value,
        extra: document.getElementById("extra").value,
        date: new Date().toLocaleString()
    };

    saveSetup(setup);
    form.reset();
    loadSetups();
});

function saveSetup(data) {
    let setups = JSON.parse(localStorage.getItem("carxSetups")) || [];
    setups.push(data);
    localStorage.setItem("carxSetups", JSON.stringify(setups));
}

function loadSetups() {
    list.innerHTML = "";

    let setups = JSON.parse(localStorage.getItem("carxSetups")) || [];

    setups.forEach((s, index) => {
        const card = document.createElement("div");
        card.className = "setup-card";

        card.innerHTML = `
            <h3>${s.carName} — ${s.category}</h3>
            <p><strong>Motor:</strong> ${s.engine}</p>
            <p><strong>Suspensión:</strong> ${s.suspension}</p>
            <p><strong>Transmisión:</strong> ${s.transmission}</p>
            <p><strong>Neumáticos:</strong> ${s.tires}</p>
            <p><strong>Notas:</strong> ${s.extra || "—"}</p>
            <p><em>Guardado: ${s.date}</em></p>
            <button class="delete-btn" onclick="deleteSetup(${index})">Eliminar</button>
        `;

        list.appendChild(card);
    });
}

function deleteSetup(index) {
    let setups = JSON.parse(localStorage.getItem("carxSetups")) || [];
    setups.splice(index, 1);
    localStorage.setItem("carxSetups", JSON.stringify(setups));
    loadSetups();
}
