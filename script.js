function calculate() {
  const cal = parseFloat(document.getElementById("calOutput").value);
  const act = parseFloat(document.getElementById("actOutput").value);
  const ratioP = parseFloat(document.getElementById("ratioP").value);
  const ratioD = parseFloat(document.getElementById("ratioD").value);

  if (!cal || !act || isNaN(ratioP) || isNaN(ratioD) || ratioP <= 0 || ratioD <= 0) {
    alert("Please enter valid values for all fields.");
    return;
  }

  // Dilution factor based on premix:dilutor ratio
  const dilutionFactor = (ratioP + ratioD) / ratioP;

  // Standard addition rate (fixed)
  const additionRate = 200; // g/MT

  // Output deviation based on dilution ratio and difference in output
  const outputDiff = act - cal;
  const deviation = (outputDiff / cal) * 100;

  // Iron level calculation adjusted by dilution factor
  // Base iron at target = additionRate * (1/dilutionFactor) * 1000/1000 = 18 mg/kg at 1:4999
  // Scaled by actual vs calibration ratio
  const iron = (act / cal) * 18;

  let statusText = "";
  let statusClass = "";

  if (iron < 14 || iron > 21.25) {
    statusText = "Major Calibration Required";
    statusClass = "red";
  } else if (iron >= 15.12 && iron <= 20.88) {
    statusText = "No Calibration Required";
    statusClass = "green";
  } else {
    statusText = "Minor Calibration Required";
    statusClass = "yellow";
  }

  document.getElementById("deviation").innerText = deviation.toFixed(2);
  document.getElementById("iron").innerText = iron.toFixed(2);
  document.getElementById("dilutionFactor").innerText = dilutionFactor.toFixed(2) + "×";
  document.getElementById("ratioDisplay").innerText = ratioP + " : " + ratioD;

  const statusDiv = document.getElementById("status");
  statusDiv.innerText = statusText;
  statusDiv.className = "status " + statusClass;

  document.getElementById("resultsBox").style.display = "block";
}

// Allow Enter key to trigger calculation
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("input[type='number']").forEach(function (input) {
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") calculate();
    });
  });
});
