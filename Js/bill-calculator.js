document.addEventListener("DOMContentLoaded", () => {
  let usageMode = "day";

  /* ELEMENTS */
  const form = document.getElementById("bill-analysis-form");
  const dayBtn = document.getElementById("Day");
  const nightBtn = document.getElementById("Night");

  const monthlyBillInput = document.getElementById("monthly-bill");
  const feedInInput = document.getElementById("feed-in-tariff");

  const resultFields = document.querySelectorAll(
    "#bill-results .text-secondary"
  );

  const projectionToggle = document.querySelector(
    "#bill-results input[type='checkbox']"
  );
  const projectionTable = document.getElementById("projection-table");

  const printBtn = document.getElementById("print-btn");
  const ctaBtn = document.getElementById("sizing-connect-cta");

  /* DAY / NIGHT */
  function setUsage(mode) {
    usageMode = mode;

    dayBtn.classList.remove("bg-secondary", "text-white");
    nightBtn.classList.remove("bg-secondary", "text-white");

    if (mode === "day") {
      dayBtn.classList.add("bg-secondary", "text-white", "rounded-full");
    } else {
      nightBtn.classList.add("bg-secondary", "text-white", "rounded-full");
    }
  }

  dayBtn.addEventListener("click", () => setUsage("day"));
  nightBtn.addEventListener("click", () => setUsage("night"));

  setUsage("day");

  /* SUBMIT */
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const monthlyBill = Number(monthlyBillInput.value);
    const feedInTariff = Number(feedInInput.value);

    if (monthlyBill <= 0) return;

    const annualNoSolar = monthlyBill * 12;
    const solarOffset = usageMode === "day" ? 0.65 : 0.45;
    const solarSavings = annualNoSolar * solarOffset;
    const feedInBonus = feedInTariff * 365;

    const annualWithSolar = Math.max(
      annualNoSolar - solarSavings - feedInBonus,
      0
    );

    const annualSavings = annualNoSolar - annualWithSolar;
    const paybackYears =
      annualSavings > 0 ? (6500 / annualSavings).toFixed(1) : "—";

    /* UI */
    resultFields[0].innerHTML = `$ ${annualNoSolar.toFixed(0)}`;
    resultFields[1].innerHTML = `$ ${annualWithSolar.toFixed(0)}`;
    resultFields[2].innerHTML = `$ ${annualSavings.toFixed(0)}`;
    resultFields[3].innerHTML = `${paybackYears} yrs`;

    const projectionRow = projectionTable.querySelectorAll("td");
    projectionRow[0].textContent = `$${(annualSavings * 5).toFixed(0)}`;
    projectionRow[1].textContent = `$${(annualSavings * 10).toFixed(0)}`;
    projectionRow[2].textContent = `$${(annualSavings * 25).toFixed(0)}`;

    /* SAVE */
    const tariffType = document.getElementById("tariff-type").value;

      localStorage.setItem(
        "billAnalysis",
        JSON.stringify({
          annualNoSolar,
          annualWithSolar,
          annualSavings,
          paybackYears,
          usageMode,
          estimatedDailyKwh: annualNoSolar / 365 / 0.3,

          // ✅ NEW
          location: "NSW", // placeholder until you add selector
          tariff: tariffType === "time-of-use" ? "Time of Use" : "Single Rate",
          daySplit: usageMode === "day" ? "Day usage" : "Night usage",
          y5: (annualSavings * 5).toFixed(0),
          y10: (annualSavings * 10).toFixed(0),
          y25: (annualSavings * 25).toFixed(0),
        })
      );

  });

  /* PROJECTIONS */
  projectionToggle.addEventListener("change", () => {
    projectionTable.style.display = projectionToggle.checked ? "table" : "none";
  });
  projectionTable.style.display = "none";

  /* CTA */
  ctaBtn.addEventListener("click", () => {
    localStorage.setItem("fromBillCTA", "true");
  });

  /* PRINT */
  printBtn.addEventListener("click", () => {
    openPrintWindow(
      JSON.parse(localStorage.getItem("billAnalysis")),
      null
    );
  });
});
