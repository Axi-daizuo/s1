document.addEventListener("DOMContentLoaded", () => {
    const trigger = document.querySelector(".accordion-trigger");
    const panel = document.querySelector(".accordion-panel");

    if (!trigger || !panel) {
        return;
    }

    trigger.addEventListener("click", () => {
        const isOpen = trigger.getAttribute("aria-expanded") === "true";
        trigger.setAttribute("aria-expanded", String(!isOpen));

        if (!isOpen) {
            panel.hidden = false;
            requestAnimationFrame(() => {
                panel.classList.add("open");
            });
        } else {
            panel.classList.remove("open");
            panel.addEventListener(
                "transitionend",
                (event) => {
                    if (event.target === panel) {
                        panel.hidden = true;
                    }
                },
                { once: true }
            );
        }
    });
});

