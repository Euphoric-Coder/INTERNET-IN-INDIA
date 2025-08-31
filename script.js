// Load JSON data and render using Handlebars
async function loadData(period) {
  try {
    const res = await fetch("data.json");
    const data = await res.json();

    if (!data[period]) {
      document.getElementById("content").innerHTML = "<p>Data not found!</p>";
      return;
    }

    // Load template
    const templateRes = await fetch("templates/timeline.hbs");
    const templateText = await templateRes.text();
    const template = Handlebars.compile(templateText);

    // Render content
    const html = template(data[period]);
    document.getElementById("content").innerHTML = html;
  } catch (err) {
    console.error("Error loading data:", err);
  }
}
