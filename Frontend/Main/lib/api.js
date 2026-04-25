const BASE_URL = "https://schematix.onrender.com";

export async function askQuery(query) {
try {
const res = await fetch(`${BASE_URL}/ask`, {
method: "POST",
headers: {
"Content-Type": "application/json",
},
body: JSON.stringify({
query: query,
k: 5,
topic_k: 3,
}),
});


const data = await res.json();
return data;


} catch (err) {
console.error("API error:", err);
return null;
}
}

export async function uploadFile(file) {
try {
const formData = new FormData();
formData.append("file", file);


const res = await fetch(`${BASE_URL}/upload`, {
  method: "POST",
  body: formData,
});

const data = await res.json();
return data;


} catch (err) {
console.error("Upload error:", err);
return null;
}
}
