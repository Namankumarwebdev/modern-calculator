let display = document.getElementById("display");
let expression = "";

function update() {
    display.value = expression;
}

document.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => {

        let value = btn.innerText;

        if (value === "C") {
            expression = "";
        }

        else if (value === "=") {
            try {
                expression = eval(expression).toString();
            } catch {
                expression = "Error";
            }
        }

        else if (value === "⌫") {
            expression = expression.slice(0, -1);
        }

        else {
            expression += value;
        }

        update();
    });
});

document.addEventListener("keydown", (e) => {

    let key = e.key;

    // numbers + operators
    if (/[0-9+\-*/.]/.test(key)) {
        expression += key;
        update();
    }

    else if (key === "Enter") {
        try {
            expression = eval(expression).toString();
        } catch {
            expression = "Error";
        }
        update();
    }

    else if (key === "Backspace") {
        expression = expression.slice(0, -1);
        update();
    }

    else if (key === "Escape") {
        expression = "";
        update();
    }
});