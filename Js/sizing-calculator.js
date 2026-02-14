document.addEventListener("DOMContentLoaded", () => {
  let usagePeriod = "day";

  /* ===============================
     1️⃣ DAY / NIGHT SELECTION
  =============================== */
  const usageButtons = document.querySelectorAll("#usage-select p");

  usageButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      usageButtons.forEach(b =>
        b.classList.remove("bg-secondary", "text-white", "rounded-full")
      );

      btn.classList.add("bg-secondary", "text-white", "rounded-full");
      usagePeriod = btn.id.toLowerCase();
    });
  });

  /* ===============================
     2️⃣ RANGE SLIDER (OVERSIZE)
  =============================== */
  const oversizeInput = document.getElementById("oversize");
  const rangeBubble = document.getElementById("rangeValue");

  function updateRange() {
    const value = Number(oversizeInput.value);
    const min = Number(oversizeInput.min) || 0;
    const max = Number(oversizeInput.max) || 100;
    const percent = ((value - min) / (max - min)) * 100;

    rangeBubble.textContent = value + "%";
    rangeBubble.style.left = `calc(${percent}% + (${8 - percent * 0.15}px))`;
    oversizeInput.style.setProperty("--fill", `${percent}%`);
  }

  oversizeInput.addEventListener("input", updateRange);
  updateRange();

  /* ===============================
     3️⃣ FORM ELEMENTS
  =============================== */
  const form = document.getElementById("sizingForm");
  const dailyKwhInput = document.getElementById("dailyKwh");
  const batteryOption = document.getElementById("battery-option");
  const printBtn = document.getElementById("printBtn");
  const summaryTextarea = document.querySelector("textarea");

  const systemSizeEl = document.querySelectorAll(
    ".bg-neutralBg div p.text-secondary"
  )[0];
  const productionEl = document.querySelectorAll(
    ".bg-neutralBg div p.text-secondary"
  )[1];
  const batteryEl = document.querySelectorAll(
    ".bg-neutralBg div p.text-secondary"
  )[2];

  /* ===============================
     4️⃣ PREFILL FROM BILL ANALYSIS
  =============================== */
  const bill = JSON.parse(localStorage.getItem("billAnalysis"));
  if (bill?.estimatedDailyKwh) {
    dailyKwhInput.value = bill.estimatedDailyKwh.toFixed(1);
  }

  /* ===============================
     5️⃣ SYSTEM CALCULATION
  =============================== */
  form.addEventListener("submit", e => {
    e.preventDefault();

    const dailyKwh = Number(dailyKwhInput.value);
    if (!dailyKwh || dailyKwh <= 0) {
      alert("Enter a valid daily kWh value");
      return;
    }

    const oversizeFactor = Number(oversizeInput.value) / 100;
    const PEAK_SUN_HOURS = 4;
    const NIGHT_RATIO = 0.6;

    const baseKw = dailyKwh / PEAK_SUN_HOURS;
    const finalKw = baseKw * (1 + oversizeFactor);
    const dailyProduction = finalKw * PEAK_SUN_HOURS;

    let batterySize = 0;
    if (batteryOption.value !== "none" || usagePeriod === "night") {
      batterySize = Math.ceil(dailyKwh * NIGHT_RATIO);
    }

    // UI UPDATE
    systemSizeEl.textContent = `${finalKw.toFixed(1)} kW`;
    productionEl.textContent = `${dailyProduction.toFixed(0)} kWh/day`;
    batteryEl.textContent = batterySize > 0 ? `${batterySize} kWh` : "No Battery";

    // SUMMARY (✅ NOW CORRECT)
    summaryTextarea.value = `Based on an average daily usage of ${dailyKwh.toFixed(
      1
    )} kWh, a ${finalKw.toFixed(
      1
    )} kW solar system is recommended.

Estimated production: ${dailyProduction.toFixed(0)} kWh per day.
Battery size: ${
      batterySize > 0 ? batterySize + " kWh" : "No battery selected"
    }.
Oversizing applied: ${oversizeInput.value}%.`;

    // SAVE
    localStorage.setItem(
      "systemRecommendation",
      JSON.stringify({
        solarKw: finalKw.toFixed(1),
        dailyProduction: dailyProduction.toFixed(0),
        batterySize,
        oversize: oversizeInput.value,
        usagePeriod
      })
    );
  });

  /* ===============================
     6️⃣ PRINT (SAFE FLOW)
  =============================== */
  printBtn.addEventListener("click", () => {
    const system = JSON.parse(localStorage.getItem("systemRecommendation"));
    if (!system) {
      alert("Please calculate the system first.");
      return;
    }

    openPrintWindow(bill, system);
  });
});
