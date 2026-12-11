const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const result = document.getElementById("result");

function calculate(operator) {
  const a = parseFloat(num1.value);
  const b = parseFloat(num2.value);

  if (isNaN(a) || isNaN(b)) {
    result.textContent = "Заполните поля";
    return;
  }

  let value;
  switch (operator) {
    case "+":
      value = a + b;
      break;
    case "-":
      value = a - b;
      break;
    case "*":
      value = a * b;
      break;
    case "/":
      if (b === 0) {
        result.textContent = "Ошибка: деление на ноль";
        return;
      }
      value = a / b;
      break;
  }

  value = Number(value.toFixed(6));

  result.textContent = "Результат: " + value;
}
