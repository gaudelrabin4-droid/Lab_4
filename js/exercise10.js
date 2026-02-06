function squareClosure() {
  return function (num) {
    return num * num;
  };
}

let squareIt = squareClosure();

function calculate() {
  let value = document.getElementById("numInput").value;
  let result = squareIt(value);

  document.getElementById("result").innerHTML =
    "The square of " + value + " is " + result;
}
