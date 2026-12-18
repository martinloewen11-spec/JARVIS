import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const check = (name, fn) => {
  try { fn(); process.stdout.write("PASS  " + name + "\n"); }
  catch (error) { process.stderr.write("FAIL  " + name + ": " + error.message + "\n"); process.exitCode = 1; }
};

check("main HTML script syntax", () => {
  const html = read("index.html");
  const match = html.match(/<script>([\\s\\S]*?)<\\/script>/i);
  if (!match) throw new Error("inline script not found");
  new Function(match[1]);
  if (!html.includes('./agent-engine.js')) throw new Error("agent module is not included");
});
check("agent engine syntax", () => new Function(read("agent-engine.js")));
check("service worker syntax", () => new Function(read("sw.js")));
check("manifest JSON", () => JSON.parse(read("manifest.json")));
check("skill index and files", () => {
  const skills = JSON.parse(read("skills/index.json"));
  if (!Array.isArray(skills) || skills.length < 1) throw new Error("empty skill index");
  for (const skill of skills) {
    if (!skill.name || !skill.description || !skill.file) throw new Error("incomplete skill metadata");
    const file = skill.file.replace(/^\\.\\//, "");
    if (!fs.existsSync(path.join(root, file))) throw new Error("missing " + file);
  }
});
check("no embedded common API key pattern", () => {
  const files = ["index.html", "agent-engine.js", "sw.js"];
  const combined = files.map(read).join("\\n");
  if (/sk-[A-Za-z0-9]{20,}/.test(combined)) throw new Error("possible API key in client files");
});
