function openPrintWindow(bill, system) {
  const today = new Date().toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const printWindow = window.open("", "_blank");
  printWindow.document.write(`
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Solar Summary</title>
<script src="https://cdn.tailwindcss.com"></script>
<style>
  @media print {
    body { background: white; }
  }
</style>
<!-- Tailwind Config -->
        <script>
            tailwind = {
            config:{
            theme: {
                extend: {
                colors: {
                    primary: '#3D7CC9',
                    secondary: '#FF6A0C',
                    neutralBg: '#F9FAFB',
                    neutralText: '#3B3B3C',
                    card: '#FFFFFF'
                },
                fontFamily: {
                    customFont: ['Nunito', 'sans-serif'],
                    headerFont: ['Newtown', 'sans-serif']
                }
                }
            }
            }
            }
        </script>
</head>

<body class="bg-white text-neutralText font-customFont">
<div class="w-[210mm] min-h-[297mm] px-[25mm] py-[25mm]">

<!-- HEADER -->
<div class="flex justify-between">
 <img src="./assets/image/logo.png" class="w-40 mx-0" alt="logo"/>
  <div class="text-right">
    <h1 class="text-xl font-bold font-headerFont text-gray-800">Solar Savings & System Summary</h1>
    <p class="text-xs ">Generated on: ${today}</p>
  </div>
</div>

<hr class="my-4">

<!-- CUSTOMER -->
<section>
<h2 class="text-sm font-bold text-gray-800 uppercase mb-2">Customer Summary</h2>
<div class="grid grid-cols-2 text-sm gap-y-1">
  <span>Location</span><span class="text-right ">${bill?.location ?? "—"}</span>
  <span>Tariff</span><span class="text-right ">${bill?.tariff ?? "—"}</span>
  <span>Day / Night</span><span class="text-right ">${bill?.daySplit ?? "—"}</span>
</div>
</section>

<!-- BILL -->
<section class="mt-5">
<h2 class="text-sm font-bold uppercase mb-2">Electricity Cost Overview</h2>
<div class="grid grid-cols-2 text-sm gap-y-1">
  <span>Annual cost (no solar)</span><span class="text-right ">$${bill?.annualNoSolar ?? "0"}</span>
  <span>Estimated cost (with solar)</span><span class="text-right ">$${bill?.annualWithSolar ?? "0"}</span>
  <span class="font-medium">Estimated savings</span>
  <span class="text-right font-bold text-orange-500">$${bill?.annualSavings ?? "0"}</span>
  <span>Payback period</span><span class="text-right ">${bill?.paybackYears ?? "—"} years</span>
</div>
</section>

<!-- SYSTEM -->
<section class="mt-5">
<h2 class="text-sm font-bold uppercase mb-2">Recommended Solar System</h2>
<div class="grid grid-cols-2 text-sm gap-y-1">
  <span>System size</span><span class="text-right ">${system?.solarKw ?? "—"} kW</span>
  <span>Production</span><span class="text-right ">${system?.dailyProduction ?? "—"} kWh/day</span>
  <span>Battery</span><span class="text-right ">${system?.batterySize ?? "—"} kWh</span>
  <span>Oversizing</span><span class="text-right ">${system?.oversize ?? "—"}%</span>
</div>
</section>

<!--YEAR PROJECTION-->
<section class="mt-5">
    <h2 class="text-sm font-bold text-gray-800 uppercase mb-2"> Long-Term Savings Projection</h2>
    <div class="grid grid-cols-2 text-sm gap-y-1">
    <span>5 Years</span><span class="text-right ">$${bill?.y5 ?? "0"}</span>
    <span>10 Years</span><span class="text-right ">$${bill?.y10 ?? "0"}</span>
    <span>25 Years</span><span class="text-right ">$${bill?.y25 ?? "0"}</span>
</div>
</section>


<footer class="mt-8 text-xs text-gray-500">
<p>Estimates are indicative only. Final design and savings may vary.</p>
<p class="text-right font-semibold mt-2">BrightLec</p>
</footer>

</div>
</body>
</html>
`);

  printWindow.document.close();

printWindow.onload = () => {
  printWindow.focus();
  printWindow.print();
};

}
