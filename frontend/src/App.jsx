function App() {

  const downloadFile = async (type) => {
    const url = `http://127.0.0.1:8000/export/${type}`;
    window.location.href = url;
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Document Export Dashboard</h2>

      <button onClick={() => downloadFile("pdf")}>
        Download PDF
      </button>

      <br /><br />

      <button onClick={() => downloadFile("excel")}>
        Download Excel
      </button>

      <br /><br />

      <button onClick={() => downloadFile("csv")}>
        Download CSV
      </button>
    </div>
  );
}

export default App;


