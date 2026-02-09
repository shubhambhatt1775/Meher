const FeatureCard = ({ title, desc }) => {
  return (
    <div
      style={{
        flex: "1",
        minWidth: "250px",
        backgroundColor: "#f7f7f7",
        padding: "20px",
        borderRadius: "20px",
      }}
    >
      <h4 style={{ marginBottom: "8px", fontSize:'35px' }}>{title}</h4>

      <p
        style={{
          fontSize: "14px",
          color: "#555",
          marginBottom: "12px",
        }}
      >
        {desc}
      </p>

      <button
        style={{
          padding: "6px 14px",
          borderRadius: "20px",
          border: "1px solid #ccc",
          background: "#fff",
          cursor: "pointer",
          justifyContent: "flex-end",
        }}
      >
        See More
      </button>
    </div>
  );
};

export default FeatureCard;
