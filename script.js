
    function calculateBMI() {
      const weight = parseFloat(document.getElementById("weight").value);
      const heightInput = parseFloat(document.getElementById("height").value);
      const resultContainer = document.getElementById("bmi-result");

      if (isNaN(weight) || isNaN(heightInput) || weight <= 0 || heightInput <= 0) {
        resultContainer.className = "mt-6 text-center font-medium text-red-600 text-lg";
        resultContainer.textContent = "⚠️ Please enter valid numeric values.";
        return;
      }

      const heightMeters = heightInput / 100;
      const bmi = (weight / (heightMeters * heightMeters)).toFixed(1);
      
      let category = "";
      if (bmi < 18.5) {
        category = "Underweight";
      } else if (bmi < 25) {
        category = "Normal weight";
      } else if (bmi < 30) {
        category = "Overweight";
      } else {
        category = "Obese";
      }
      resultContainer.className = "mt-6 text-center font-medium text-emerald-700 text-lg";
      resultContainer.textContent = `Your BMI: ${bmi} — (${category})`;
    }
