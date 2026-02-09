const SectionHeader = () => {
  return (
    <div>
      <button
        style={{
          padding: "6px 14px",
          borderRadius: "20px",
          border: "1px solid #ddd",
          background: "#fff",
          cursor: "pointer",
          marginBottom: "12px",
        }}
      >
        See More Product
      </button>

      <h2
        style={{
          fontSize: "28px",
          lineHeight: "1.3",
          margin: 0,
        }}
      >
        Top-Selling Product <br /> of the year Collection
      </h2>
    </div>
  );
};

export default SectionHeader;
