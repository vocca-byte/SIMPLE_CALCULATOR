function appendValue(value) {
    document.getElementById('display').value += value;
}
function clearDisplay() {
    document.getElementById('display').value = '';
}
function clearEverything() {
    document.getElementById('display').value= '';
}
function Backspace() {
    var value = document.getElementById('display').value;
    document.getElementById('display').value = value.substr(0, value.length - 1);
}
function calculateResult() {
    try{
        document.getElementById('display').value = eval(document.getElementById('display').value);
    } catch(e) {
        document.getElementById('display').value = 'Invalid Expression';
    }
}