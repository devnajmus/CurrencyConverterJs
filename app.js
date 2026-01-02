const BASE_URL =
  "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");

// Populate dropdowns
for (let select of dropdowns) {
  for (let currCode in countryList) {
    const option = document.createElement("option");
    option.value = currCode;
    option.innerText = currCode;

    if (select.name === "from" && currCode === "USD") option.selected = true;
    if (select.name === "to" && currCode === "INR") option.selected = true;

    select.append(option);
  }

  select.addEventListener("change", (e) => updateFlag(e.target));
}

// Fetch exchange rate
const updateExchangeRate = async () => {
  try {
    const amount = document.querySelector(".amount input");
    let amtVal = Number(amount.value);

    if (!amtVal || amtVal <= 0) {
      amtVal = 1;
      amount.value = "1";
    }

    msg.innerText = "Fetching exchange rate...";

    const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;

    const response = await fetch(URL);
    if (!response.ok) throw new Error("API failed");

    const data = await response.json();
    const rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];

    msg.innerText = `${amtVal} ${fromCurr.value} = ${(amtVal * rate).toFixed(
      2
    )} ${toCurr.value}`;
  } catch (err) {
    msg.innerText = "Something went wrong. Try again!";
    console.error(err);
  }
};

// Update flag
const updateFlag = (element) => {
  const currCode = element.value;
  const countryCode = countryList[currCode];

  const img = element.parentElement.querySelector("img");
  if (!img || !countryCode) return;

  img.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
};

btn.addEventListener("click", (e) => {
  e.preventDefault();
  updateExchangeRate();
});

window.addEventListener("load", updateExchangeRate);
