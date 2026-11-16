import { useState } from "react";
import Header from "./components/Header";
import Results from "./components/Results";
import UserInput from "./components/UserInput";

function App() {
  const [userInput, setUserInput] = useState({
    initialInvestment: 1000000,
    annualInvestment: 400000,
    expectedReturn: 5,
    duration: 10,
  });

  function handleChange(inputTarget, inputValue) {
    setUserInput((prevInput) => {
      return {
        ...prevInput,
        [inputTarget]: +inputValue, // Convert the input value to a number
      };
    });
  }

  let durationIsValid = userInput.duration >= 1;

  return (
    <>
      <Header />
      <UserInput userInput={userInput} handleChange={handleChange} />
      {durationIsValid && <Results input={userInput} />}
      {!durationIsValid && <p style={{textAlign: "center", color: "red", fontWeight: "bold"}}>Please enter a valid duration (at least 1 year).</p>}
    </>
  )
}

export default App
