const fs = require("fs/promises");
const path = require("path");

async function myReadFile(fileName) {
    const filePath = path.join(process.cwd(), "db", fileName);
    const data = await fs.readFile(filePath, "utf-8");
    return JSON.parse(data);
}

module.exports = myReadFile;
