const modal = document.getElementById("modal");

const modalTitle = document.getElementById("modal-title");
const modalText = document.getElementById("modal-text");

function showModal(title, text) {
    modalTitle.textContent = title;
    modalText.textContent = text;
    modal.hidden = false;
}

document.querySelector('[data-action="play"]')
    .addEventListener("click", () => {
        showModal(
            "СКОРО!",
            "Игровой режим пока находится в разработке."
        );
    });

document.querySelector('[data-action="settings"]')
    .addEventListener("click", () => {
        showModal(
            "НАСТРОЙКИ",
            "Настройки появятся здесь."
        );
    });

document.querySelector('[data-action="exit"]')
    .addEventListener("click", () => {
        showModal(
            "ВЫЙТИ?",
            "Можешь закрыть эту вкладку. Браузер не позволяет сайту принудительно закрыть её."
        );
    });

document.getElementById("modal-close")
    .addEventListener("click", () => {
        modal.hidden = true;
    });

modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        modal.hidden = true;
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        modal.hidden = true;
    }
});
