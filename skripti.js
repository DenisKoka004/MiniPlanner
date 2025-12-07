const tabs = document.querySelectorAll(".tab");
const sections = document.querySelectorAll(".section");

tabs.forEach(btn => {
    btn.addEventListener("click", () => {
        tabs.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const id = btn.getAttribute("data-target");
        sections.forEach(sec => sec.classList.remove("active"));
        document.getElementById(id).classList.add("active");
    });
});


let detyrat = JSON.parse(localStorage.getItem("detyrat") || "[]");
shfaqDetyrat();

document.getElementById("shtoDetyre").addEventListener("click", () => {
    const input = document.getElementById("detyrInput");
    const value = input.value.trim();
    if (!value) return;

    detyrat.push({ text: value, done: false });
    ruaj("detyrat", detyrat);
    shfaqDetyrat();
    input.value = "";
});

function shfaqDetyrat() {
    const lista = document.getElementById("listaDetyrave");
    lista.innerHTML = "";

    detyrat.forEach((d, i) => {
        const li = document.createElement("li");
        if (d.done) li.classList.add("done");

        const span = document.createElement("span");
        span.textContent = d.text;

        const div = document.createElement("div");

        const doneBtn = document.createElement("button");
        doneBtn.textContent = "✔";
        doneBtn.addEventListener("click", () => {
            d.done = !d.done;
            ruaj("detyrat", detyrat);
            shfaqDetyrat();
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "✖";
        deleteBtn.addEventListener("click", () => {
            detyrat.splice(i, 1);
            ruaj("detyrat", detyrat);
            shfaqDetyrat();
        });

        div.appendChild(doneBtn);
        div.appendChild(deleteBtn);

        li.appendChild(span);
        li.appendChild(div);
        lista.appendChild(li);
    });
}


let blerjet = JSON.parse(localStorage.getItem("blerjet") || "[]");
shfaqBlerjet();

document.getElementById("shtoBlerje").addEventListener("click", () => {
    const input = document.getElementById("blerjeInput");
    const value = input.value.trim();
    if (!value) return;

    blerjet.push(value);
    ruaj("blerjet", blerjet);
    shfaqBlerjet();
    input.value = "";
});

function shfaqBlerjet() {
    const lista = document.getElementById("listaBlerjeve");
    lista.innerHTML = "";

    blerjet.forEach((b, i) => {
        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = b;

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "✖";
        deleteBtn.addEventListener("click", () => {
            blerjet.splice(i, 1);
            ruaj("blerjet", blerjet);
            shfaqBlerjet();
        });

        li.appendChild(span);
        li.appendChild(deleteBtn);
        lista.appendChild(li);
    });
}

const shenimet = document.getElementById("zonaShenimeve");
shenimet.value = localStorage.getItem("shenime") || "";

document.getElementById("ruajShenime").addEventListener("click", () => {
    localStorage.setItem("shenime", shenimet.value);
});

function ruaj(emri, data) {
    localStorage.setItem(emri, JSON.stringify(data));
}

