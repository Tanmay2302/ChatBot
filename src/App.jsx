import React, { useState } from "react";

const App = () => {
  const [question, setQuestion] = useState("");
  const [result, SetResult] = useState("");

  const payload = {
    contents: [
      {
        parts: [
          {
            text: question,
          },
        ],
      },
    ],
  };
  const URL = import.meta.env.VITE_API_KEY;
  const askQuestion = async () => {
    let response = await fetch(URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
    response = await response.json();

    let dataString = response.results[0].parts[0].text;
    dataString = dataString.split("* ").map((item) => item.trim());

    SetResult(dataString);
  };

  return (
    <div className="grid grid-cols-5 h-screen text-center">
      {/* left sidebar */}
      <div className="col-span-1 bg-zinc-800"></div>
      {/* main content */}
      <div className="col-span-4 p-10">
        <div className="container h-120 overflow-scroll">
          <div className="text-white ">{result}</div>
        </div>
        <div
          className="bg-zinc-800 w-1/2 text-white m-auto rounded-4xl border
        border-zinc-700 flex p-1 h-14 pr-5 mt-10"
        >
          <input
            type="text"
            placeholder="Ask me anything..."
            className=" w-full
          h-full p-4 outline-none"
            onChange={(e) => setQuestion(e.target.value)}
            value={question}
          />
          <button onClick={askQuestion} className="text-white">
            Ask
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
