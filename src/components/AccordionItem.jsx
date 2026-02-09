const AccordionItem = ({ title, open }) => {
  return (
    <div
      style={{
        padding: "12px 0",
        borderBottom: "1px solid #ddd",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        fontSize: "15px",
        fontWeight: open ? "600" : "400",
      }}
    >
      <span>{title}</span>
      <span style={{ fontSize: "20px" }}>{open ? "−" : "+"}</span>
    </div>
  );
};

export default AccordionItem;
