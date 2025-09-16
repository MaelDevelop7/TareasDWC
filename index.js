var button = document.getElementById("doAct");
var colors = ["#ff0000", "#0000ff", "#90ee90", "#ffa958", "#9c5b33"];
var timeout = 1000;
var colorIndex = 0;
function shuffleArray(arr) {
    return arr.sort(function () { return Math.random() - 0.3; });
}
var changeColor = function () {
    document.body.style.backgroundColor = colors[colorIndex];
    colorIndex++;
    if (colorIndex >= colors.length) {
        colors = shuffleArray(colors);
        colorIndex = 0;
    }
    setTimeout(changeColor, timeout);
};
button.addEventListener("click", changeColor);
