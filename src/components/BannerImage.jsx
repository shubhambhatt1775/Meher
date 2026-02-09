const BannerImage = () => {
  return (
    <div
      style={{
        flex: "1",
        minWidth: "260px",
        position: "relative",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Background Circles */}
      <div
        style={{
          position: "absolute",
          width: "220px",
          height: "220px",
          borderRadius: "50%",
          backgroundColor: "#f3efe9",
          left: "40px",
        }}
      />

      <div
        style={{
          position: "absolute",
          width: "200px",
          height: "200px",
          borderRadius: "50%",
          backgroundColor: "#e3effb",
          right: "20px",
          bottom: "20px",
        }}
      />

      {/* Bag Image */}
      <img
        src="https://i.pinimg.com/736x/4b/bc/b2/4bbcb2ae381ad982475f74f9bc22d16d.jpg"
        alt="Leather Bag"
        style={{
          width: "260px",
          zIndex: 2,
        }}
      />
    </div>
  );
};

export default BannerImage;
