const CategoryTabs = () => {
  const tabs = ["Shoes", "Clothing", "Accessories", "Jewellery"];

  return (
    <div
      style={{
        display: "flex",
        gap: "10px",
        marginBottom: "25px",
        flexWrap: "wrap",
      }}
    >
      {tabs.map((tab, index) => (
        <button
          key={index}
          style={{
            padding: "6px 14px",
            borderRadius: "20px",
            border: "1px solid #ddd",
            backgroundColor: index === 0 ? "#000" : "#fff",
            color: index === 0 ? "#fff" : "#000",
            cursor: "pointer",
            fontSize: "13px",
          }}
        >
          {tab}
        </button>
      ))}
    </div>
  );
};

export default CategoryTabs;
