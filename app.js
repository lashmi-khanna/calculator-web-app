const themeToggle = document.querySelector("#theme-toggle");
const calcForm = document.querySelector("#calc-form");
const num1Input = document.querySelector("#num1");
const num2Input = document.querySelector("#num2");
const opButtons = document.querySelectorAll(".op-select-btn");
const calcText = document.querySelector("#calc-text");
const resultDisplay = document.querySelector("#result");
const historyList = document.querySelector("#history-list");

let activeOperation = "+";

themeToggle.addEventListener("click", () => {
    const body = document.body;
    if (body.classList.contains("dark-tech-mode")) {
        body.classList.replace("dark-tech-mode", "light-tech-mode");
        themeToggle.innerHTML = "<span>☼</span>";
    } else {
        body.classList.replace("light-tech-mode", "dark-tech-mode");
        themeToggle.innerHTML = "<span>✦</span>";
    }
});

opButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        opButtons.forEach(b => b.classList.remove("active"));
        
        btn.classList.add("active");
        
        activeOperation = btn.getAttribute("data-op");
    });
});

//Bonus: log history
const addLogToHistory = (equationString, evaluationOutput) => {
    const logItem = document.createElement("div");
    logItem.classList.add("history-item");
    
    logItem.innerHTML = `
        <span class="hist-eq">${equationString} =</span>
        <span class="hist-res">${evaluationOutput}</span>
    `;
    
    historyList.insertBefore(logItem, historyList.firstChild);
    
    if (historyList.children.length > 6) {
        historyList.removeChild(historyList.lastChild);
    }
};


const calculate = () => {
    let val1 = num1Input.value.trim();
    let val2 = num2Input.value.trim();

    if (val1 === "" || val2 === "") {
        updateUIOutput("PLEASE GIVE INPUT", "");
        return;
    }

    let n1 = parseFloat(val1);
    let n2 = parseFloat(val2);
    let result = 0;

    switch (activeOperation) {
        case "+":
            result = n1 + n2;
            break;
        case "-":
            result = n1 - n2;
            break;
        case "*":
            result = n1 * n2;
            break;
        case "/"://Bonus: Division by Zero error handling
            if (n2 === 0) {
                updateUIOutput("CANNOT DIVIDE BY ZERO", `${n1} ÷ 0`);
                return;
            }
            result = n1 / n2;
            break;
        default:
            return;
    }

    let displaySymbol = activeOperation;
    if (displaySymbol === "*") displaySymbol = "×";
    if (displaySymbol === "/") displaySymbol = "÷";

    const operationalEquationText = `${n1} ${displaySymbol} ${n2}`;

    updateUIOutput(result, `${operationalEquationText} =`);
    
    addLogToHistory(operationalEquationText, result);
};

const updateUIOutput = (finalValue, dynamicHistory) => {
    calcText.innerText = dynamicHistory;
    resultDisplay.innerText = finalValue;

    resultDisplay.classList.remove("animate-result");
    void resultDisplay.offsetWidth; 
    resultDisplay.classList.add("animate-result");
};

calcForm.addEventListener("submit", (e) => {
    e.preventDefault(); 
    calculate();
});

//bonus: keyboard enter key trigger
window.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        calculate();
    }
});