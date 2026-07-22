function ColorPicker({
  colors,
  stock,
  selectedColor,
  setSelectedColor,
  setQuantity
}) {
  return (
    <div className="colors">
      {colors.map((color) => {
        const isOut = stock[color] === 0;

        return (
          <button
            key={color}
            onClick={() => {
              if (!isOut) {
                setSelectedColor(color);
                setQuantity(1);
              }
            }}
            disabled={isOut}
            className="colorBtn"
            style={{
              backgroundColor:
                selectedColor === color
                  ? "black"
                  : "white",
              color:
                selectedColor === color
                  ? "white"
                  : "black",
              opacity: isOut ? 0.4 : 1
            }}
          >
            {color}
          </button>
        );
      })}
    </div>
  );
}

export default ColorPicker;