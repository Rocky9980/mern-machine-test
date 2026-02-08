import { useState } from "react";

function Upload() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!file) {
      setMessage("Please select a file");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/upload", {
      method: "POST",
      body: formData
    });

    const data = await res.json();
    setMessage(data.message || "Upload complete");
  };

  return (
    <div>
      <h2>Upload CSV</h2>

      <form onSubmit={handleUpload}>
        <input
          type="file"
          accept=".csv,.xlsx,.xls"
          onChange={(e) => setFile(e.target.files[0])}
        />
        <br /><br />
        <button>Upload</button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}

export default Upload;
