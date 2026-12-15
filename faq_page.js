const questions = document.querySelectorAll(".question");

questions.forEach(function (question) {
    const btn = question.querySelector(".question-btn");

    btn.addEventListener("click", function () {

        questions.forEach(function (item) {
            if (item !== question) {
                item.classList.remove("show-text");

                item.querySelector(".question-btn")
                    .setAttribute("aria-expanded", "false");
            }
        });

        question.classList.toggle("show-text");

        btn.setAttribute(
            "aria-expanded",
            question.classList.contains("show-text")
        );
    });
});