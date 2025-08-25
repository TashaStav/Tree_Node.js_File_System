const fs = require('node:fs/promises');
const path = require('node:path');

const args = process.argv.slice(2);
const dirPath = args[0] || ".";


const depthFlag = args.indexOf("-d") !== -1 ? args.indexOf("-d") : args.indexOf("--depth");
const maxDepth = depthFlag !== -1 ? parseInt(args[depthFlag + 1]) : Infinity;


async function drawTree(dir, prefix = "", depth = 0, maxDepth = Infinity, counter = { files: 0, dirs: 0 }) {
  if (depth > maxDepth) return counter;

  const entries = await fs.readdir(dir, { withFileTypes: true });

  for (let i = 0; i < entries.length; i++) {
    const item = entries[i];
    const last = i === entries.length - 1;
    const pointer = last ? "└──" : "├──";

    console.log(prefix + pointer + item.name);

    if (item.isDirectory()) {
      counter.dirs++;
      const newPrefix = prefix + (last ? "   " : "│  ");
      await drawTree(path.join(dir, item.name), newPrefix, depth + 1, maxDepth, counter);
    } else {
      counter.files++;
    }
  }

  return counter;
}

(async () => {
  console.log(dirPath);
  const counter = await drawTree(dirPath, "", 1, maxDepth);
  console.log(`\n${counter.dirs} directories, ${counter.files} files`);
})();
