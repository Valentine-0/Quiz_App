// Question will be asked
const Questions = [
    {
        id: 0,
        q: "What is the full meaning of the acronym HTML?",
        a: [
            { text: "Hyper-Text Transfer Protocol", isCorrect: false },
            { text: "Hyper-Text Pre Processor", isCorrect: false },
            { text: "Hyper-text Markup Language", isCorrect: true },
            { text: "Hyper-text Transfer Protocol-Secured", isCorrect: false}
        ]
    },
    {
        id: 1,
        q: "What is the default port number of HTTPS?",
        a: [
            { text: "443", isCorrect: true, isSelected: false },
            { text: "21", isCorrect: false },
            { text: "80", isCorrect: false },
            { text: "3306", isCorrect: false }
        ]
    },
    {
        id: 2,
        q: "What is the Default port number of MySQL?",
        a: [
            { text: "8080", isCorrect: false },
            { text: "22", isCorrect: false },
            { text: "21", isCorrect: false },
            { text: "3306", isCorrect: true}
        ]
    },
    {
        id: 3,
        q: "In JavaScript, what is the output of: typeof null?",
        a: [
            { text: "'null'", isCorrect: false },
            { text: "'undefined'", isCorrect: false },
            { text: "'object'", isCorrect: true },
            { text: "'boolean'", isCorrect: false }
        ]
    },
    {
        id: 4,
        q: "Which protocol is used to translate a domain name into an IP address?",
        a: [
            { text: "DHCP", isCorrect: false },
            { text: "FTP", isCorrect: false },
            { text: "DNS", isCorrect: true },
            { text: "SNMP", isCorrect: false }
        ]
    },
    {
        id: 5,
        q: "Which keyword is used to create a constant in modern JavaScript?",
        a: [
            { text: "var", isCorrect: false },
            { text: "let", isCorrect: false },
            { text: "const", isCorrect: true },
            { text: "final", isCorrect: false }
        ]
    },
    {
        id: 6,
        q: "What does the 'TCP' in TCP/IP stand for?",
        a: [
            { text: "Transmission Control Protocol", isCorrect: true },
            { text: "Transfer Center Program", isCorrect: false },
            { text: "Total Communication Protocol", isCorrect: false },
            { text: "Technical Connection Path", isCorrect: false }
        ]
    },
    {
        id: 7,
        q: "Which array method adds an element to the beginning of an array?",
        a: [
            { text: "push()", isCorrect: false },
            { text: "unshift()", isCorrect: true },
            { text: "pop()", isCorrect: false },
            { text: "shift()", isCorrect: false }
        ]
    },
    {
        id: 8,
        q: "What is the size of an IPv4 address?",
        a: [
            { text: "32 bits", isCorrect: true },
            { text: "64 bits", isCorrect: false },
            { text: "128 bits", isCorrect: false },
            { text: "16 bits", isCorrect: false }
        ]
    },
    {
        id: 9,
        q: "What does DOM stand for in web development?",
        a: [
            { text: "Data Object Management", isCorrect: false },
            { text: "Document Object Model", isCorrect: true },
            { text: "Direct Object Method", isCorrect: false },
            { text: "Digital Ordinance Model", isCorrect: false }
        ]
    },
    {
        id: 10,
        q: "Which protocol is 'connectionless' and often used for streaming?",
        a: [
            { text: "TCP", isCorrect: false },
            { text: "HTTP", isCorrect: false },
            { text: "UDP", isCorrect: true },
            { text: "SSH", isCorrect: false }
        ]
    },
    {
        id: 11,
        q: "Which operator is used for strict equality (checks both value and type)?",
        a: [
            { text: "==", isCorrect: false },
            { text: "=", isCorrect: false },
            { text: "===", isCorrect: true },
            { text: "!==", isCorrect: false }
        ]
    },
    {
        id: 12,
        q: "What is the purpose of a Subnet Mask?",
        a: [
            { text: "To identify the host portion of an IP address", isCorrect: false },
            { text: "To hide the IP address", isCorrect: false },
            { text: "To distinguish the network ID from the host ID", isCorrect: true },
            { text: "To speed up the internet", isCorrect: false }
        ]
    },
    {
        id: 13,
        q: "What will 'console.log(2 + '2')' output?",
        a: [
            { text: "4", isCorrect: false },
            { text: "NaN", isCorrect: false },
            { text: "'22'", isCorrect: true },
            { text: "undefined", isCorrect: false }
        ]
    },
    {
        id: 14,
        q: "Which HTTP status code represents 'Not Found'?",
        a: [
            { text: "200", isCorrect: false },
            { text: "404", isCorrect: true },
            { text: "500", isCorrect: false },
            { text: "403", isCorrect: false }
        ]
    },
    {
        id: 15,
        q: "Which JavaScript function is used to execute a block of code after a specified delay?",
        a: [
            { text: "setInterval()", isCorrect: false },
            { text: "setTime()", isCorrect: false },
            { text: "setTimeout()", isCorrect: true },
            { text: "delay()", isCorrect: false }
        ]
    },
    {
        id: 16,
        q: "What is the loopback IP address for a local machine?",
        a: [
            { text: "192.168.1.1", isCorrect: false },
            { text: "127.0.0.1", isCorrect: true },
            { text: "10.0.0.1", isCorrect: false },
            { text: "8.8.8.8", isCorrect: false }
        ]
    },
    {
        id: 17,
        q: "Which keyword is used to handle asynchronous operations in ES6?",
        a: [
            { text: "sync/wait", isCorrect: false },
            { text: "async/await", isCorrect: true },
            { text: "promise/then", isCorrect: false },
            { text: "defer", isCorrect: false }
        ]
    },
    {
        id: 18,
        q: "What is the maximum number of ports available for a single IP address?",
        a: [
            { text: "1024", isCorrect: false },
            { text: "32768", isCorrect: false },
            { text: "65535", isCorrect: true },
            { text: "8080", isCorrect: false }
        ]
    },
    {
        id: 19,
        q: "Which of the following is used to store data in the browser that does not expire?",
        a: [
            { text: "sessionStorage", isCorrect: false },
            { text: "Cookies", isCorrect: false },
            { text: "localStorage", isCorrect: true },
            { text: "Cache", isCorrect: false }
        ]
    },
    {
        id: 20,
        q: "Which layer is responsible for encryption and decryption in the OSI model?",
        a: [
            { text: "Application Layer", isCorrect: false },
            { text: "Presentation Layer", isCorrect: true },
            { text: "Session Layer", isCorrect: false },
            { text: "Network Layer", isCorrect: false }
        ]
    },
    {
        id: 21,
        q: "What is the output of: console.log(0.1 + 0.2 === 0.3)?",
        a: [
            { text: "true", isCorrect: false },
            { text: "false", isCorrect: true },
            { text: "NaN", isCorrect: false },
            { text: "undefined", isCorrect: false }
        ]
    },
    {
        id: 22,
        q: "Which command-line tool is used to test the reachability of a host?",
        a: [
            { text: "ping", isCorrect: true },
            { text: "ipconfig", isCorrect: false },
            { text: "tracert", isCorrect: false },
            { text: "nslookup", isCorrect: false }
        ]
    },
    {
        id: 23,
        q: "What does the 'map()' method do in JavaScript?",
        a: [
            { text: "Filters out items", isCorrect: false },
            { text: "Creates a new array by calling a function on every element", isCorrect: true },
            { text: "Sorts the existing array", isCorrect: false },
            { text: "Combines two arrays", isCorrect: false }
        ]
    },
    {
        id: 24,
        q: "What is the standard port for SSH?",
        a: [
            { text: "80", isCorrect: false },
            { text: "21", isCorrect: false },
            { text: "22", isCorrect: true },
            { text: "25", isCorrect: false }
        ]
    },
    {
        id: 25,
        q: "In JavaScript, what is 'Hoisting'?",
        a: [
            { text: "Moving all declarations to the top of the scope", isCorrect: true },
            { text: "An error caused by undefined variables", isCorrect: false },
            { text: "A method to sort an array", isCorrect: false },
            { text: "Deleting unused variables", isCorrect: false }
        ]
    },
    {
        id: 26,
        q: "Which networking device operates primarily at the Data Link Layer?",
        a: [
            { text: "Router", isCorrect: false },
            { text: "Hub", isCorrect: false },
            { text: "Switch", isCorrect: true },
            { text: "Gateway", isCorrect: false }
        ]
    },
    {
        id: 27,
        q: "What does 'JSON' stand for?",
        a: [
            { text: "JavaScript Object Notation", isCorrect: true },
            { text: "Joint System Object Network", isCorrect: false },
            { text: "Java Standard Object Name", isCorrect: false },
            { text: "JavaScript Online Nodes", isCorrect: false }
        ]
    },
    {
        id: 28,
        q: "Which protocol is used for sending emails?",
        a: [
            { text: "POP3", isCorrect: false },
            { text: "SMTP", isCorrect: true },
            { text: "IMAP", isCorrect: false },
            { text: "HTTP", isCorrect: false }
        ]
    },
    {
        id: 29,
        q: "What is the result of '!!' operator in JavaScript?",
        a: [
            { text: "Converts a value to its boolean equivalent", isCorrect: true },
            { text: "Negates a value twice for an error", isCorrect: false },
            { text: "Checks for null only", isCorrect: false },
            { text: "Nothing, it's a syntax error", isCorrect: false }
        ]
    },
    {
        id: 30,
        q: "What is the primary function of a Router?",
        a: [
            { text: "Connecting computers within a single local network", isCorrect: false },
            { text: "Forwarding packets between different networks", isCorrect: true },
            { text: "Translating HTML to text", isCorrect: false },
            { text: "Storing web pages", isCorrect: false }
        ]
    }
]

let currentIndex = 0;
let previousIndex = -1;
const totalQuestions = Questions.length;

function updateUI() {
    const progressBar = document.getElementById("progress-bar");
    const questionNumber = document.getElementById("question-number");

    // Update progress bar
    const progress = ((currentIndex + 1) / totalQuestions) * 100;
    progressBar.style.width = `${progress}%`;

    // Update question number
    questionNumber.innerText = `Question ${currentIndex + 1} of ${totalQuestions}`;

    // Show previous button after first question
    const previousButton = document.querySelector(".previous");
    if (currentIndex > 0) {
        previousButton.style.display = "block";
    } else {
        previousButton.style.display = "none";
    }

    // Show end screen
    if (progressBar.style.width == "100%") {
        showEndScreen();
    }
}

function handleNext() {
    if (currentIndex < totalQuestions - 1) {
        previousIndex = currentIndex;
        currentIndex++;
        updateUI();
    } else {
        alert("Quiz completed!");
    }
}

function handlePrevious() {
    if (currentIndex > 0) {
        currentIndex--;
        updateUI();
    }
}

// Set start
var start = true;

// Iterate
function iterate(id) {

    // Getting the result display section
    var result = document.getElementsByClassName("result");
    result[0].innerText = "";

    // Getting the question
    const question = document.getElementById("question");

    // Setting the question text
    question.innerText = Questions[id].q;

    // Getting the options
    const op1 = document.getElementById('op1');
    const op2 = document.getElementById('op2');
    const op3 = document.getElementById('op3');
    const op4 = document.getElementById('op4');

    // Providing the option text
    op1.innerText = Questions[id].a[0].text;
    op2.innerText = Questions[id].a[1].text;
    op3.innerText = Questions[id].a[2].text;
    op4.innerText = Questions[id].a[3].text;

    // Providing the true or false value to the options
    op1.value = Questions[id].a[0].isCorrect;
    op2.value = Questions[id].a[1].isCorrect;
    op3.value = Questions[id].a[2].isCorrect;
    op4.value = Questions[id].a[3].isCorrect;

    var selected = "";

    // Show selection for op1
    op1.addEventListener("click", () => {
        op1.style.backgroundColor = "lightgoldenrodyellow";
        op2.style.backgroundColor = "lightskyblue";
        op3.style.backgroundColor = "lightskyblue";
        op4.style.backgroundColor = "lightskyblue";
        selected = op1.value;
    })

    // Show selection for op2
    op2.addEventListener("click", () => {
        op1.style.backgroundColor = "lightskyblue";
        op2.style.backgroundColor = "lightgoldenrodyellow";
        op3.style.backgroundColor = "lightskyblue";
        op4.style.backgroundColor = "lightskyblue";
        selected = op2.value;
    })

    // Show selection for op3
    op3.addEventListener("click", () => {
        op1.style.backgroundColor = "lightskyblue";
        op2.style.backgroundColor = "lightskyblue";
        op3.style.backgroundColor = "lightgoldenrodyellow";
        op4.style.backgroundColor = "lightskyblue";
        selected = op3.value;
    })

    // Show selection for op4
    op4.addEventListener("click", () => {
        op1.style.backgroundColor = "lightskyblue";
        op2.style.backgroundColor = "lightskyblue";
        op3.style.backgroundColor = "lightskyblue";
        op4.style.backgroundColor = "lightgoldenrodyellow";
        selected = op4.value;
    })

    // Grabbing the evaluate button
    const evaluate = document.getElementsByClassName("evaluate");

    // Evaluate method
    evaluate[0].addEventListener("click", () => {
        if (selected == "true") {
            result[0].innerHTML = "True";
            result[0].style.color = "green";
        } else {
            result[0].innerHTML = "False";
            result[0].style.color = "red"
        }
    })
}

if (start) {
    iterate("0");
}

// Previous button and method
// Next button and method
const next = document.getElementsByClassName("next")[0];
const previous = document.getElementsByClassName("previous")[0];
var id = 0;
updateUI();

next.addEventListener("click", () => {
    start = false;
    if (id < Questions.length) {
        id++;
        iterate(id);
        console.log(id);
        handleNext();
    }
})

previous.addEventListener("click", () => {
    start = false;
    if (id < Questions.length) {
        id--;
        iterate(id);
        console.log(id);
        handlePrevious();
    }
})

// Restart quiz when done
function restartQuiz() {
    currentIndex = 0;
    previousIndex = -1;
    updateUI();
}

// Show end screen
function showEndScreen() {
    const optionsContainer = document.getElementById("option-container");

    // Clear buttons and add a Restart Button
    optionsContainer.innerHTML = "";
    const restartButton = document.createElement("button");
    restartButton.innerText = "Restart Quiz";
    restartButton.classList.add("evaluate");
    restartButton.addEventListener("click", restartQuiz);
    optionsContainer.appendChild(restartButton);
}