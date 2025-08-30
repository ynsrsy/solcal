document.getElementById("solarForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const dailyUse = parseFloat(document.getElementById("dailyUse").value);
  const panelWattage = parseFloat(document.getElementById("panelWattage").value);
  const sunHours = parseFloat(document.getElementById("sunHours").value);
  const systemCost = parseFloat(document.getElementById("systemCost").value);
  const rate = parseFloat(document.getElementById("rate").value);

  const dailyOutput = (panelWattage * sunHours) / 1000; // kWh/day
  const yearlyOutput = dailyOutput * 365;
  const annualSavings = yearlyOutput * rate;
  const payback = systemCost / annualSavings;

  document.getElementById("results").innerHTML = `
    <h3>Results:</h3>
    <p>Daily Solar Output: <b>${dailyOutput.toFixed(2)} kWh</b></p>
    <p>Yearly Solar Output: <b>${yearlyOutput.toFixed(2)} kWh</b></p>
    <p>Annual Savings: <b>$${annualSavings.toFixed(2)}</b></p>
    <p>Estimated Payback Period: <b>${payback.toFixed(1)} years</b></p>
  `;
});