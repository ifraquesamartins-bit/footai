const fileInput = document.getElementById("fileInput");
const preview = document.getElementById("preview");
const form = document.getElementById("uploadForm");
const loading = document.getElementById("loading");
const btn = document.getElementById("btn");

fileInput.addEventListener("change", function () {
    const file = this.files[0];

    if (file) {
        const reader = new FileReader();

        reader.onload = function (e) {
            preview.innerHTML = `
                <img src="${e.target.result}">
            `;
        };

        reader.readAsDataURL(file);
    }
});

/* UX PRO: loading state */
form.addEventListener("submit", function () {
    loading.classList.remove("hidden");
    btn.disabled = true;
    btn.innerText = "Analizando...";
});