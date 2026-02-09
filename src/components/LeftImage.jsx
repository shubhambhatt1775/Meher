const LeftImage = () => {
  return (
    <div
      style={{
        flex: "1",
        minWidth: "280px",
        height: "500px",
      }}
    >
      <img
        src="https://i.pinimg.com/1200x/a2/bf/7f/a2bf7f9c3764cf987d40844a16b1058a.jpg"
        alt="Model"
        style={{
          width: "100%",
          height: "100%",
          borderRadius: "20px",
          objectFit: "cover",
        }}
      />
    </div>
  );
};

export default LeftImage;
