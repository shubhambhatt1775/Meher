import AccordionItem from './AccordionItem.jsx'
const RightAccordion = () => {
  return (
    <div
      style={{
        flex: "1",
        minWidth: "280px",
        backgroundColor: "#f7f7f7",
        padding: "20px",
        borderRadius: "20px",
      }}
    >
      <h2 style={{ marginBottom: "10px" }}>Why Choose Us</h2>

      <p
        style={{
          fontSize: "14px",
          color: "#555",
          marginBottom: "20px",
        }}
      >
        We pride ourselves on offering products that meet the highest standards
        of quality. Each item is carefully selected, tested, and crafted.
      </p>

      <AccordionItem title="Unrivaled Quality" />
      <AccordionItem title="Sustains bulous" />
      <AccordionItem title="Unrivaled Variety" open />
      <AccordionItem title="Legacy Of Excellence" />
    </div>
  );
};

export default RightAccordion;
