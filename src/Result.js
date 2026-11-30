import React from "react";
import { Link, useSearchParams } from "react-router-dom";

function Result() {
  const [searchParams] = useSearchParams();

  const height = Number(searchParams.get("height"));
  const weight = Number(searchParams.get("weight"));

  const bmi = weight / ((height / 100) * (height / 100));

  let category = "";

  if (bmi < 18.5) {
    category = "Underweight";
  } else if (bmi < 25) {
    category = "Normal Weight";
  } else if (bmi < 30) {
    category = "Overweight";
  } else {
    category = "Obese";
  }

  return (
    <div className="container">
      <h1>BMI Result</h1>

      <h2>Your BMI: {bmi.toFixed(2)}</h2>
      <h2>Category: {category}</h2>

      <Link to="/bmi">
        <button>Calculate Again</button>
      </Link>

      <Link to="/">
        <button>Home</button>
      </Link>
    </div>
  );
}

export default Result;