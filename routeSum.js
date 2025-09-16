const distances = [
  { start: "chennai", end: "villupuram", distance: 166 },
  { start: "villupuram", end: "trichy", distance: 165 },
  { start: "trichy", end: "madurai", distance: 138 },
  { start: "madurai", end: "thirunelvelli", distance: 171 },
  { start: "thirunelvelli", end: "kanyakumari", distance: 85 },
  { start: "trichy", end: "karur", distance: 83 },
];
// Defines direct distances between city pairs

const routes = [
  { start: "chennai", end: "trichy", stops: ["chennai", "villupuram", "trichy"] },
  { start: "chennai", end: "karur", stops: ["chennai", "villupuram", "trichy", "karur"] },
  { start: "trichy", end: "thirunelvelli", stops: ["trichy", "madurai", "thirunelvelli"] },
];
// Defines routes with ordered stops between cities

const getRouteDistance = (stops, distances) =>
  stops.reduce((total, from, i, arr) => {
    if (i === arr.length - 1) return total; // Skip last stop

    const to = arr[i + 1]; // Get next stop
    const segment = distances.find(
      ({ start, end }) =>
        (start === from && end === to) || (start === to && end === from)
    ); // Find matching segment in either direction

    return total + (segment?.distance || 0); // Add distance or 0 if not found
  }, 0);
// Calculates total distance by chaining stops and summing matching segments

const distanceSummary = routes.map(({ start, end, stops }) => ({
  Start: start,
  End: end,
  Stops: stops,
  TotalDistance: getRouteDistance(stops, distances),
}));
// Maps each route to a summary object with start, end, stops, and computed total distance

console.table(distanceSummary);
// Displays the final summary in a clean table format in the console