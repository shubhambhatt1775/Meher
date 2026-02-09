const TestimonialCard = ({ name, date, text }) => {
  return (
    <div
      style={{
        backgroundColor: "#fff",
        borderRadius: "16px",
        padding: "18px",
        width: "320px",
        boxSizing: "border-box",
        boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {/* Top */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          marginBottom: "10px",
        }}
      >
        <div
          style={{
            width: "42px",
            height: "42px",
            borderRadius: "50%",
            backgroundColor: "#eaeaea",
            marginRight: "10px",
          }}
        />

        <div>
          <div style={{ fontWeight: "600", fontSize: "14px" }}>{name}</div>
          <div style={{ fontSize: "12px", color: "#888" }}>{date}</div>
        </div>

        <div
          style={{
            marginLeft: "auto",
            color: "#f5b400",
            fontSize: "14px",
          }}
        >
          ★ ★ ★ ★ ★
        </div>
      </div>

      {/* Content */}
      <div
        style={{
          fontSize: "13px",
          color: "#555",
          lineHeight: "1.6",
        }}
      >
        <strong style={{ display: "block", marginBottom: "6px" }}>
          A Cut Above The Rest
        </strong>
        {text}
      </div>
    </div>
  );
};

export default TestimonialCard;
