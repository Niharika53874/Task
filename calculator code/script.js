function addValue(value)
{
    document.getElementById("result").value += value;
}
function calculate()
{
    let data = document.getElementById("result").value;
    document.getElementById("result").value = eval(data);
}
function clearScreen()
{
    document.getElementById("result").value = "";
}