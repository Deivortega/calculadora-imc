function bmiCalculator() {
  var weight = document.getElementById("weight").value;
  var height = document.getElementById("height").value;

  var heightM = height / 100;
  var bmiCalculate = Math.floor(weight / (heightM ** 2));

  document.getElementById("result-number").textContent = bmiCalculate;

  if (bmiCalculate < 18.5) {
    document.getElementById("result-text").textContent = "Tu peso en relación a tu altura, es inferior al normal.";
  } else if (bmiCalculate >= 18.5 && bmiCalculate < 25) {
    document.getElementById("result-text").textContent = "Tienes un IMC normal.";
  } else if (bmiCalculate >= 25 && bmiCalculate < 30) {
    document.getElementById("result-text").textContent = "Tu peso en relación a tu altura, es superior al normal.";
  } else {
    document.getElementById("result-text").textContent = "Según tu IMC, podrías tener un problema de obesidad.";
  }
}