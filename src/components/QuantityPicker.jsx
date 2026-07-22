function QuantityPicker({
  quantity,
  increaseQty,
  decreaseQty
}) {
  return (
    <div className="qty">
      <button onClick={decreaseQty}>-</button>
      <span>{quantity}</span>
      <button onClick={increaseQty}>+</button>
    </div>
  );
}

export default QuantityPicker;