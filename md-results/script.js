// Source: GG26-governor.csv (votes by jurisdiction)
const DATA = [
  {"jurisdiction": "Allegany", "moore": 7139, "cox": 13859, "ellis": 364, "white": 499, "others": 22, "total": 21883},
  {"jurisdiction": "Anne Arundel", "moore": 132005, "cox": 90520, "ellis": 5106, "white": 4425, "others": 932, "total": 232988},
  {"jurisdiction": "Baltimore City", "moore": 144773, "cox": 15363, "ellis": 5699, "white": 5207, "others": 428, "total": 171470},
  {"jurisdiction": "Baltimore County", "moore": 187096, "cox": 102461, "ellis": 7133, "white": 6898, "others": 993, "total": 304581},
  {"jurisdiction": "Calvert", "moore": 17408, "cox": 20722, "ellis": 849, "white": 778, "others": 96, "total": 39853},
  {"jurisdiction": "Caroline", "moore": 3427, "cox": 7882, "ellis": 207, "white": 255, "others": 25, "total": 11796},
  {"jurisdiction": "Carroll", "moore": 26386, "cox": 44749, "ellis": 1648, "white": 1331, "others": 241, "total": 74355},
  {"jurisdiction": "Cecil", "moore": 12706, "cox": 21441, "ellis": 643, "white": 780, "others": 51, "total": 35621},
  {"jurisdiction": "Charles", "moore": 50882, "cox": 16324, "ellis": 1319, "white": 1559, "others": 131, "total": 70215},
  {"jurisdiction": "Dorchester", "moore": 5139, "cox": 7369, "ellis": 183, "white": 353, "others": 15, "total": 13059},
  {"jurisdiction": "Frederick", "moore": 67111, "cox": 44816, "ellis": 2513, "white": 1867, "others": 221, "total": 116528},
  {"jurisdiction": "Garrett", "moore": 2539, "cox": 8044, "ellis": 119, "white": 218, "others": 12, "total": 10932},
  {"jurisdiction": "Harford", "moore": 46994, "cox": 59315, "ellis": 2372, "white": 2241, "others": 290, "total": 111212},
  {"jurisdiction": "Howard", "moore": 99539, "cox": 33909, "ellis": 3804, "white": 2286, "others": 422, "total": 139960},
  {"jurisdiction": "Kent", "moore": 4158, "cox": 4403, "ellis": 159, "white": 150, "others": 13, "total": 8883},
  {"jurisdiction": "Montgomery", "moore": 311044, "cox": 62211, "ellis": 7043, "white": 5245, "others": 911, "total": 386454},
  {"jurisdiction": "Prince George's", "moore": 275478, "cox": 20648, "ellis": 5877, "white": 5539, "others": 834, "total": 308376},
  {"jurisdiction": "Queen Anne's", "moore": 8503, "cox": 15291, "ellis": 481, "white": 407, "others": 59, "total": 24741},
  {"jurisdiction": "Saint Mary's", "moore": 17412, "cox": 22923, "ellis": 910, "white": 1075, "others": 68, "total": 42388},
  {"jurisdiction": "Somerset", "moore": 2979, "cox": 4351, "ellis": 87, "white": 178, "others": 6, "total": 7601},
  {"jurisdiction": "Talbot", "moore": 8908, "cox": 9106, "ellis": 266, "white": 238, "others": 49, "total": 18567},
  {"jurisdiction": "Washington", "moore": 20779, "cox": 27383, "ellis": 1010, "white": 1019, "others": 76, "total": 50267},
  {"jurisdiction": "Wicomico", "moore": 16286, "cox": 16400, "ellis": 642, "white": 848, "others": 54, "total": 34230},
  {"jurisdiction": "Worcester", "moore": 9190, "cox": 14566, "ellis": 392, "white": 467, "others": 30, "total": 24645}
];

const CANDIDATES = [
  { key: "moore", name: "Wes Moore", party: "Democratic" },
  { key: "cox", name: "Dan Cox", party: "Republican" },
  { key: "ellis", name: "Andy Ellis", party: "Green" },
  { key: "white", name: "Cathy White", party: "Working Class" },
  { key: "others", name: "Others", party: "" }
];

const fmt = new Intl.NumberFormat("en-US");

function sumRows(rows) {
  const totals = { total: 0 };
  CANDIDATES.forEach(c => (totals[c.key] = 0));
  rows.forEach(r => {
    totals.total += r.total;
    CANDIDATES.forEach(c => (totals[c.key] += r[c.key]));
  });
  return totals;
}

// Winner = named candidate with the most votes ("Others" is not a candidate)
function findWinner(totals) {
  const named = CANDIDATES.filter(c => c.key !== "others");
  const top = Math.max(...named.map(c => totals[c.key]));
  const leaders = named.filter(c => totals[c.key] === top);
  return leaders.length === 1 ? leaders[0] : null;
}

function renderResults(listEl, winnerEl, totals) {
  const winner = findWinner(totals);
  winnerEl.textContent = winner
    ? "Winner: " + winner.name + " (" + winner.party + "), " +
      ((totals[winner.key] / totals.total) * 100).toFixed(1) + "%"
    : "Winner: tied";

  listEl.innerHTML = "";
  CANDIDATES.forEach(c => {
    const votes = totals[c.key];
    const pct = totals.total ? (votes / totals.total) * 100 : 0;
    const isWinner = winner && winner.key === c.key;
    const li = document.createElement("li");
    li.innerHTML =
      '<div class="row-head">' +
        '<span class="name">' + c.name +
          (c.party ? '<span class="party">' + c.party + '</span>' : '') +
          (isWinner ? '<span class="badge">Winner</span>' : '') +
          '<span class="votes">' + fmt.format(votes) + ' votes</span></span>' +
        '<span class="pct">' + pct.toFixed(1) + '%</span>' +
      '</div>' +
      '<div class="track"><div class="bar" style="width:' + pct +
        '%; --bar-color: var(--' + c.key + ')"></div></div>';
    listEl.appendChild(li);
  });
}

// Statewide
const statewide = sumRows(DATA);
document.getElementById("statewide-total").textContent =
  fmt.format(statewide.total) + " total votes";
renderResults(
  document.getElementById("statewide-results"),
  document.getElementById("statewide-winner"),
  statewide
);

// County drop-down
const select = document.getElementById("county-select");
const countyTotal = document.getElementById("county-total");
const countyWinner = document.getElementById("county-winner");
const countyResults = document.getElementById("county-results");

DATA.forEach(r => {
  const opt = document.createElement("option");
  opt.value = r.jurisdiction;
  opt.textContent = r.jurisdiction;
  select.appendChild(opt);
});

function showCounty() {
  const row = DATA.find(r => r.jurisdiction === select.value);
  if (!row) {
    countyTotal.textContent = "Select a county to see its results.";
    countyWinner.textContent = "";
    countyResults.innerHTML = "";
    return;
  }
  countyTotal.textContent = fmt.format(row.total) + " total votes in " + row.jurisdiction;
  renderResults(countyResults, countyWinner, row);
}

select.addEventListener("change", showCounty);
showCounty();
