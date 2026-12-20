
function sendMessage() {

    let input = document.getElementById("user-input");

    let question = input.value.toLowerCase().trim();

    if (question === "") {
        return;
    }

    let chatBox = document.getElementById("chat-box");

    chatBox.innerHTML +=
        `<p class="user">${question}</p>`;

    let answer = "Sorry, I don't understand. Please ask about courses, admission or documents.";

    if (question.includes("course")) {
        answer = "We offer MCA, MBA, BCA and BBA courses.";
    }
    else if (question.includes("admission")) {
        answer = "You can apply through the college admission office.";
    }
    else if (question.includes("document")) {
        answer = "Required documents include marksheets, ID proof and photographs.";
    }
    else if (question.includes("hello") ||
             question.includes("hi")) {
        answer = "Hello! Welcome to our college.";
    }

    chatBox.innerHTML +=
        `<p class="bot">${answer}</p>`;

    input.value = "";

    chatBox.scrollTop = chatBox.scrollHeight;
}
