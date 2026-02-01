const svg = document.getElementById("canvas");
if (!svg) throw new Error('SVG element with id "canvas" not found');

const SVG_NS = "http://www.w3.org/2000/svg";

let drawing = false;
let polyline = null;

svg.addEventListener("mousedown", (e) => {
	drawing = true;

	polyline = document.createElementNS(SVG_NS, "polyline");
	polyline.setAttribute("fill", "none");
	polyline.setAttribute("stroke", "black");
	polyline.setAttribute("stroke-width", "3");

	svg.appendChild(polyline);
	addPoint(e);
});

svg.addEventListener("mousemove", (e) => {
	if (!drawing) return;
	addPoint(e);
});

svg.addEventListener("mouseup", () => {
	drawing = false;
	polyline = null;
});

svg.addEventListener("mouseleave", () => {
	drawing = false;
	polyline = null;
});

function addPoint(e) {
	if (!polyline) return;

	const rect = svg.getBoundingClientRect();
	const x = e.clientX - rect.left;
	const y = e.clientY - rect.top;

	const points = polyline.getAttribute("points") || "";
	const newPoints = points ? points + ` ${x},${y}` : `${x},${y}`;
	polyline.setAttribute("points", newPoints);
}
