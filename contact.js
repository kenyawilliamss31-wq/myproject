const form = document.getElementById("contact-form");
const formFeedback = document.getElementById("form-feedback");


form.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    
    const reason = document.querySelector('input[name="reason"]:checked').value;

    if (reason === "question") {
        formFeedback.textContent = "Thanks, " + name + "! We got your question and will reply soon.";
    } else {
        formFeedback.textContent = "Thanks, " + name + "! We appreciate your feedback.";
    }

    form.reset();
});