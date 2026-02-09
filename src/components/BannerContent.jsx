const BannerContent = () => {
  return (
    <div
      style={{
        flex: "1",
        minWidth: "260px",
      }}
    >
      <h1
        style={{
          fontSize: "40px",
          margin: "0 0 19px 0",
          lineHeight: "1.2",
        }}
      >
        Best Lather Bag <br /> Collection For You
      </h1>

      <p
        style={{
          fontSize: "18px",
          color: "#555",
          maxWidth: "360px",
          marginBottom: "20px",
        }}
      >
        For those who prefer a hands-free, stylish, and functional option.
      </p>

      <button
        style={{
          padding: "10px 22px",
          borderRadius: "30px",
          border: "1px solid #ddd",
          backgroundColor: "#fff",
          cursor: "pointer",
          fontSize: "19px",
        }}
      >
        Shop Now
      </button>
    </div>
  );
};

export default BannerContent;
