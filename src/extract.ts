const quiet = Bun.argv.includes("-q");
const text = await new Response(Bun.stdin.stream()).text();
for (const line of text.split(/\r?\n/)) {
  const [family, varName] = line.split(",");
  if (!varName || !varName.startsWith("--")) {
    if (!quiet && line.trim()) console.error(`skip: ${family ?? ""}`);
    continue;
  }
  console.log(`${varName.trim()}: ${family.trim()}`);
}