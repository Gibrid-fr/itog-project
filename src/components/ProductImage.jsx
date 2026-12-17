const fallback = "/products/placeholder.svg";

export default function ProductImage({ product, className }) {
  function showFallback(event) {
    const image = event.currentTarget;
    if (image.getAttribute("src") !== fallback) {
      image.src = fallback;
    }
  }

  return (
    <img
      src={product.image || fallback}
      alt={product.title}
      className={className}
      onError={showFallback}
    />
  );
}
