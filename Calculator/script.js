let output = document.getElementById("output");

function press(num) {
  if (output.innerText === "0") output.innerText = "";
  output.innerText += num;
}

function clearAll() {
  output.innerText = "0";
}

function clearEntry() {
  let exp = output.innerText;
  output.innerText = exp.slice(0, -1) || "0";
}

function deleteChar() {
  output.innerText = "0";
}

function calculate() {
  try {
    output.innerText = eval(output.innerText);
  } catch {
    output.innerText = "Error";
  }
}
