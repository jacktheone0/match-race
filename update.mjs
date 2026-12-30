// Makes the web page from a finished build of the game: node update.mjs path/to/MatchRace.html
import fs from 'node:fs';
const html = fs.readFileSync(process.argv[2], 'utf8'), end = html.lastIndexOf('\n}\n</script>');
if (end < 0 || !html.includes('const coach = {')) throw new Error('This does not look like a MatchRace.html build.');
// Race notes can only be sent from the Claude copy of the game, so the web copy neither stores them nor says it sent them.
const web = `
// ===== web page only =====
if (!window.claude) { coach.keep = () => {}; coach.send = () => {}; coach.tell = () => {}; $('#kept').textContent = ''; }
`;
fs.writeFileSync(new URL('index.html', import.meta.url), html.slice(0, end) + web + html.slice(end));
