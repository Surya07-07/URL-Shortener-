import { useState } from "react";
import api from "../api/axiosClient";

function UrlForm() {
  const [longUrl, setLongUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!longUrl.trim()) return;
    const res = await api.post("/shorten", { longUrl });
    setShortUrl(res.data.shortUrl);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>URL Shortener</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter long URL"
          value={longUrl}
          onChange={(e) => setLongUrl(e.target.value)}
          style={{ width: "60%", padding: "8px" }}
        />
        <button
          type="submit"
          style={{
            marginLeft: "10px",
            padding: "8px 16px",
            cursor: "pointer"
          }}
        >
          Shorten
        </button>
      </form>

      {shortUrl && (
        <p style={{ marginTop: "20px" }}>
          Short URL: <a href={shortUrl}>{shortUrl}</a>
        </p>
      )}
    </div>
  );
}

export default UrlForm;
