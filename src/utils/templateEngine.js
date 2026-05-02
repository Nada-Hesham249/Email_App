const fs = require("fs");
const path = require("path");

const templatesDir = path.join(__dirname, "..", "templates");

function renderTemplate(templateName, data = {}) {
  const filePath = path.join(templatesDir, templateName);

  if (!fs.existsSync(filePath)) {
    throw new Error(`Template not found: ${templateName}`);
  }

  let html = fs.readFileSync(filePath, "utf-8");

  for (const [key, value] of Object.entries(data)) {
    html = html.replace(new RegExp(`\\{\\{${key}\\}\\}`, "g"), value);
  }

  return html;
}

module.exports = { renderTemplate };
