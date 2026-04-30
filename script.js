
// Make Quiz Data
const quizData = [
    {
        question: "What does HTML stand for?",
        options: ["Hypertext Markup Language", "Hyper Tool Markup Language", "Hyperlinks Text Mark Language", "Home Tool Markup Language"],
        correct: 0,
    },
    {
        question: "Which tag is used to define a table?",
        options: ["<table>", "<tab>", "<tr>", "<td>"],
        correct: 0,
    },
    {
        question: "Which HTML tag is used to create a form?",
        options: ["<form>", "<input>", "<label>", "<submit>"],
        correct: 0,
    },
    {
        question: "Which attribute is used to open a link in a new tab?",
        options: ["target", "href", "src", "alt"],
        correct: 0,
    },
    {
        question: "Which HTML tag is used for checkbox?",
        options: ["<input type='checkbox'>", "<checkbox>", "<check>", "<box>"],
        correct: 0,
    },
    {
        question: "Which CSS property controls padding?",
        options: ["margin", "padding", "spacing", "border"],
        correct: 1,
    },
    // {
    //     question: "Which CSS property makes text italic?",
    //     options: ["font-style", "text-style", "italic", "font-weight"],
    //     correct: 0,
    // },
    // {
    //     question: "Which CSS property sets font family?",
    //     options: ["font-style", "font-family", "text-font", "family"],
    //     correct: 1,
    // },
    // {
    //     question: "Which CSS value makes position fixed?",
    //     options: ["absolute", "fixed", "relative", "sticky"],
    //     correct: 1,
    // },
    // {
    //     question: "Which CSS property controls border?",
    //     options: ["border", "outline", "frame", "edge"],
    //     correct: 0,
    // },
    // {
    //     question: "Which keyword is used to declare constant in JS?",
    //     options: ["var", "let", "const", "constant"],
    //     correct: 2,
    // },
    // {
    //     question: "Which operator is used for addition?",
    //     options: ["+", "-", "*", "/"],
    //     correct: 0,
    // },
    // {
    //     question: "Which function is used to take user input?",
    //     options: ["input()", "prompt()", "alert()", "console.log()"],
    //     correct: 1,
    // },
    // {
    //     question: "Which method converts object to JSON string?",
    //     options: ["JSON.parse()", "JSON.stringify()", "JSON.convert()", "JSON.toString()"],
    //     correct: 1,
    // },
    // {
    //     question: "Which event occurs when button is clicked?",
    //     options: ["onchange", "onclick", "onhover", "onmouse"],
    //     correct: 1,
    // },
    // {
    //     question: "Which HTML tag is used for video?",
    //     options: ["<video>", "<media>", "<movie>", "<vid>"],
    //     correct: 0,
    // },
    // {
    //     question: "Which HTML tag is used for audio?",
    //     options: ["<audio>", "<sound>", "<music>", "<mp3>"],
    //     correct: 0,
    // },
    // {
    //     question: "Which CSS property controls display type?",
    //     options: ["display", "visibility", "position", "float"],
    //     correct: 0,
    // },
    // {
    //     question: "Which display value hides element?",
    //     options: ["none", "hidden", "block", "inline"],
    //     correct: 0,
    // },
    // {
    //     question: "Which CSS property controls overflow?",
    //     options: ["overflow", "flow", "scroll", "wrap"],
    //     correct: 0,
    // },
    // {
    //     question: "Which JS method removes first array element?",
    //     options: ["shift()", "pop()", "push()", "slice()"],
    //     correct: 0,
    // },
    // {
    //     question: "Which JS method adds element at beginning?",
    //     options: ["push()", "pop()", "shift()", "unshift()"],
    //     correct: 3,
    // },
    // {
    //     question: "Which HTML tag is used for dropdown?",
    //     options: ["<select>", "<dropdown>", "<list>", "<option>"],
    //     correct: 0,
    // },
    // {
    //     question: "Which tag defines option in dropdown?",
    //     options: ["<option>", "<select>", "<item>", "<list>"],
    //     correct: 0,
    // },
    // {
    //     question: "Which CSS property controls z-index?",
    //     options: ["z-index", "index", "layer", "depth"],
    //     correct: 0,
    // },
    // {
    //     question: "Which CSS property controls float?",
    //     options: ["float", "align", "position", "display"],
    //     correct: 0,
    // },
    // {
    //     question: "Which HTML tag is used for bold text?",
    //     options: ["<b>", "<bold>", "<strong>", "<text-bold>"],
    //     correct: 0,
    // },
    // {
    //     question: "Which HTML tag is semantic?",
    //     options: ["<div>", "<span>", "<header>", "<b>"],
    //     correct: 2,
    // },
    // {
    //     question: "Which JS loop is best for arrays?",
    //     options: ["for", "while", "forEach", "do-while"],
    //     correct: 2,
    // },
    // {
    //     question: "Which JS method filters array?",
    //     options: ["map()", "filter()", "reduce()", "slice()"],
    //     correct: 1,
    // },
    // {
    //     question: "Which CSS unit is absolute?",
    //     options: ["em", "%", "px", "rem"],
    //     correct: 2,
    // },
    // {
    //     question: "Which CSS property controls cursor?",
    //     options: ["pointer", "cursor", "mouse", "hover"],
    //     correct: 1,
    // },
    // {
    //     question: "Which JS keyword defines function?",
    //     options: ["function", "def", "func", "method"],
    //     correct: 0,
    // },
    // {
    //     question: "Which HTML tag is used for iframe?",
    //     options: ["<iframe>", "<frame>", "<embed>", "<window>"],
    //     correct: 0,
    // },
    // {
    //     question: "Which CSS property controls shadow?",
    //     options: ["shadow", "box-shadow", "text-shadow", "both"],
    //     correct: 3,
    // },
    // {
    //     question: "Which JS method joins strings?",
    //     options: ["concat()", "join()", "merge()", "add()"],
    //     correct: 0,
    // },
    // {
    //     question: "Which HTML tag is used for navigation?",
    //     options: ["<nav>", "<menu>", "<navigation>", "<ul>"],
    //     correct: 0,
    // },
    // {
    //     question: "Which CSS property controls grid layout?",
    //     options: ["grid", "flex", "layout", "display"],
    //     correct: 0,
    // },
    // {
    //     question: "Which JS method finds element in array?",
    //     options: ["find()", "search()", "filter()", "locate()"],
    //     correct: 0,
    // },
    // {
    //     question: "Which HTML tag is used for footer?",
    //     options: ["<footer>", "<bottom>", "<end>", "<foot>"],
    //     correct: 0,
    // }
];

// DOM Intregration
var questionElement = document.getElementById("quizQuestion");
var answerElem = document.querySelectorAll(".answer");
var [options1, options2, options3, options4] = document.querySelectorAll("#option-1, #option-2, #option-3, #option-4");
var submitBtn = document.getElementById("submit-btn");

var currentQuiz = 0;
var score = 0;

// Load Quiz Or Quiz Data in options and question
var loadQuiz = () => {
    const { question, options } = quizData[currentQuiz];
    console.log(question);
    questionElement.innerText = question;
    // options.forEach((currentOption, index) => {
    // })
    options.forEach((currentOption, index) => window[`option-${index + 1}`].innerText = currentOption);
}
loadQuiz()

// Get Selected Option

var getSelectedOptions = () => {
    // let answerIndex;
    // answerElement.forEach((currentOptions, index) => {
    //     if (currentOptions.checked) {
    //         answerIndex = index
    //     }
    // });
    // return answerIndex;
    let answerElement = Array.from(answerElem)
    return answerElement.findIndex((currentElement) => {
        return currentElement.checked
    })
}
var deselectedAnswer=()=>{
    return answerElem.forEach((currentElement)=> currentElement.checked=false )
}
submitBtn.addEventListener("click", () => {
    var selectedOptionIndex = getSelectedOptions()
    console.log(selectedOptionIndex);
    currentQuiz++;
    if (currentQuiz < quizData.length){
        deselectedAnswer();
        loadQuiz()
    }
})