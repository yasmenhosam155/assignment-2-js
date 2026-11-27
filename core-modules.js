const path = require("path");
const fs = require("fs");
const events = require("events");
const emit = new events();
const os = require("os");
const zlib = require("zlib");
const { pipeline } = require("stream");

// PART 1
// Q1
function getCurrentPath() {
  const currentFile = __filename;
  const currentDir = __dirname;
  console.log(`{File : ${currentFile} , Dir : ${currentDir}}`);
}
getCurrentPath();

//-----------------------------------------------------------------------------------------------
//Q2

function fileName(filePath) {
  return path.basename(filePath);
}

console.log(fileName("E:/Node.js/assignment2/core-modules.js"));

//-----------------------------------------------------------------------------------------------
//Q3

function buildPath(obj) {
  return path.join(obj.dir, obj.name + obj.ext);
}

console.log(buildPath({ dir: "/folder", name: "app", ext: ".js" }));

//-----------------------------------------------------------------------------------------------
//Q4

function fileExt(filePath) {
  return path.extname(filePath);
}

console.log(fileExt("/docs/readme.md"));

//-----------------------------------------------------------------------------------------------
//Q5

function fileNameExt(filePath) {
  const result = path.parse(filePath);

  return {
    Name: result.name,
    Ext: result.ext,
  };
}

console.log(fileNameExt("/home/app/main.js"));

//-----------------------------------------------------------------------------------------------
//Q6

function isAbs(filePath) {
  return path.isAbsolute(filePath);
}

console.log(isAbs("/home/user/file.txt"));

//-----------------------------------------------------------------------------------------------
//Q7

function segments(...seg) {
  return path.join(...seg).replaceAll("\\", "/");
}

console.log(segments("src", "components", "App.js"));

//-----------------------------------------------------------------------------------------------
//Q8

function resolvePath(relativePath) {
  return path.resolve(relativePath);
}

console.log(resolvePath("./core-modules.js"));

//-----------------------------------------------------------------------------------------------
//Q9

function joinTwo(path1, path2) {
  return path.join(path1, path2).replaceAll("\\", "/");
}

console.log(joinTwo("/folder1", "folder2/file.txt"));

//-----------------------------------------------------------------------------------------------
//Q10

function deleteFile(filePath) {
  fs.unlink(filePath, (err) => {
    if (err) {
      console.log(err.message);
      return;
    }

    console.log("file deleted successfully");
  });
}

deleteFile("E:/Node.js/assignment2/file.txt");

//-----------------------------------------------------------------------------------------------
//Q11

function createFolder(folderName) {
  fs.mkdirSync(folderName);
}

try {
  createFolder("folder1");
  console.log("Success");
} catch (error) {
  console.log(error.message ?? error);
}

//-----------------------------------------------------------------------------------------------
//Q12

emit.on("start", () => {
  console.log(" Welcome event triggered!");
});

emit.emit("start");

//-----------------------------------------------------------------------------------------------
//Q13

emit.on("login", (username) => {
  console.log(`User logged in: ${username}`);
});

emit.emit("login", "Ahmed");

//-----------------------------------------------------------------------------------------------
//Q14

const content = fs.readFileSync("E:/Node.js/assignment2/text.txt", {
  encoding: "utf8",
});

console.log(content);

//-----------------------------------------------------------------------------------------------
//Q15

fs.writeFile("./async.txt", "Async save", (err) => {
  if (err) {
    console.log(err);
    return;
  }

  console.log("file written successfully");
});

//-----------------------------------------------------------------------------------------------
//Q16

function isExist(fileName) {
  return fs.existsSync(fileName);
}

console.log(isExist("text.txt"));

//-----------------------------------------------------------------------------------------------
//Q17

function myOS() {
  return {
    platform: os.platform(),
    arch: os.arch(),
  };
}

console.log(myOS());

//-----------------------------------------------------------------------------------------------
//Q18

function readFileChunks(filePath) {
  const readStream = fs.createReadStream(filePath, { encoding: "utf8" });

  readStream.on("data", (chunk) => {
    console.log(chunk);
  });

  readStream.on("end", () => {
    console.log("File reading completed!");
  });

  readStream.on("error", (err) => {
    console.log("Error:", err.message);
  });
}

readFileChunks("./big.txt");

//-----------------------------------------------------------------------------------------------
//Q19

function readFileStream(filePath) {
  return fs.createReadStream(filePath, {
    encoding: "utf8",
  });
}

function writeFileStream(filePath) {
  return fs.createWriteStream(filePath);
}

function copyFrom(f1, f2) {
  const readStream = readFileStream(f1);
  const writeStream = writeFileStream(f2);

  readStream.pipe(writeStream);

  writeStream.on("finish", () => {
    console.log("Copied successfully");
  });

  readStream.on("error", (err) => {
    console.log(err.message);
  });

  writeStream.on("error", (err) => {
    console.log(err.message);
  });
}

copyFrom("./source.txt", "./dest.txt");

//-----------------------------------------------------------------------------------------------
//Q20

function compressFile(inputPath, outputPath) {
  const readStream = fs.createReadStream(inputPath);
  const gzip = zlib.createGzip();
  const writeStream = fs.createWriteStream(outputPath);

  pipeline(readStream, gzip, writeStream, (err) => {
    if (err) {
      console.error("Compression failed:", err);
    } else {
      console.log("File compressed successfully!");
    }
  });
}

compressFile("./data.txt", "./data.txt.gz");
