import { cliffChart } from "./charts.js";
import { getJSON } from "./format.js";

// reveal on scroll
const io = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// the runway cliff, from the real dataset statistics
getJSON("/api/dashboard").then((stats) => {
  cliffChart(document.getElementById("cliff-chart"), stats.runway_bands, "light");
}).catch(() => {
  document.getElementById("cliff-chart").replaceWith(Object.assign(document.createElement("p"), { textContent: "Chart unavailable: start the back end." }));
});
