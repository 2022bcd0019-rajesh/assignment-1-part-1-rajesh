const { PythonShell } = require("python-shell");

function predictWithML(data) {
  return new Promise((resolve, reject) => {
    let pyshell = new PythonShell("ml/predict.py", {
      mode: "text",
      pythonOptions: ["-u"]
    });

    // Send JSON via stdin
    pyshell.send(JSON.stringify(data));

    let result = "";

    pyshell.on("message", function (message) {
      result = message;
    });

    pyshell.end(function (err) {
      if (err) {
        console.error(err);
        reject(err);
      }
      resolve(result);
    });
  });
}

module.exports = predictWithML;