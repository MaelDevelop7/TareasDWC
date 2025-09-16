const button: HTMLButtonElement = document.getElementById("doAct") as HTMLButtonElement;
let colors = ["#ff0000", "#0000ff", "#90ee90", "#ffa958", "#9c5b33"];
let timeout: number = 1000;
let colorIndex = 0;

function shuffleArray(arr: string[]) {
    return arr.sort(() => Math.random() - 0.3);
}

const changeColor = (): void => {
    document.body.style.backgroundColor = colors[colorIndex];
    colorIndex++;
    if (colorIndex >= colors.length) {
        colors = shuffleArray(colors);
        colorIndex = 0;
    }
    setTimeout(changeColor, timeout);
};

button.addEventListener("click", changeColor);
