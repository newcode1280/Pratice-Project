function Gallery({
  selectedImage,
  setSelectedImage,
  images,
  productName
}) {
  return (
    <div className="left">
      <img
        src={selectedImage}
        alt={productName}
        className="mainImage"
      />

      <div className="thumbs">
        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            alt={`product ${i + 1}`}
            onError={(event) => {
              event.target.src = "/img/img1.jpg";
            }}
            onClick={() => setSelectedImage(img)}
            className="thumb"
            style={{
              border:
                selectedImage === img
                  ? "2px solid black"
                  : "1px solid #ccc"
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default Gallery;