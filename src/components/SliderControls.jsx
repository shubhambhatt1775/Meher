const SliderControls = () => {
  return (
    <div
      style={{
        marginTop: "20px",
        display: "flex",
        justifyContent: "flex-end",
        gap: "10px",
      }}
    >
      <button
        style={{
          width: "36px",
          height: "36px",
          borderRadius: "50%",
          border: "1px solid #ddd",
          cursor: "pointer",
          background: "#fff",
        }}
      >
        ←
      </button>

      <button
        style={{
          width: "36px",
          height: "36px",
          borderRadius: "50%",
          border: "1px solid #ddd",
          cursor: "pointer",
          background: "#fff",
        }}
      >
        →
      </button>
    </div>
  );
};

export default SliderControls;
