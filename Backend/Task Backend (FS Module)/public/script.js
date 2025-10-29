const fetchData = async () => {
  try {
    const url = "http://localhost:3000/view";
    const response = await fetch(url);
    const data = await response.json();
    console.log(response);
  } catch (err) {
    console.log("Failed to fetch Data !!", err);
  }
};

fetchData();

alert("hello");
