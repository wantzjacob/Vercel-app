// Relative URLs work both locally (npm run dev) and on Vercel.
const API_BASE = "/api";
const output = document.getElementById("output");

async function callApi(path, options) {
    output.textContent = "Loading…";
    try {
        const res = await fetch(API_BASE + path, options);
        const data = await res.json();
        output.textContent = `${res.status} ${res.statusText}\n` + JSON.stringify(data, null, 2);
    } catch (err) {
        output.textContent = "Request failed: " + err.message;
    }
}

document.getElementById("helloBtn").addEventListener("click", () => callApi("/hello"));
document.getElementById("timeBtn").addEventListener("click", () => callApi("/time"));

document.getElementById("echoForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const text = document.getElementById("echoInput").value;
    callApi("/echo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text })
    });
});
