import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../hooks/useCart";
import { validateFullName, validateEmail, validatePhone, validateAddress } from "../utils/validators";
import styles from "./CheckoutPage.module.css";

const COMMENT_LIMIT = 200;

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { clearCart } = useCart();

  const [values, setValues] = useState({
    fullName: "", email: "", phone: "", address: "", deliveryType: "courier", comment: "",
  });
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const overLimit = values.comment.length > COMMENT_LIMIT;

  const errors = {
    fullName: validateFullName(values.fullName),
    email: validateEmail(values.email),
    phone: validatePhone(values.phone),
    address: validateAddress(values.address),
  };
  const isValid = Object.values(errors).every((e) => !e);

  function setField(name, value) {
    setValues((v) => ({ ...v, [name]: value }));
  }
  function markTouched(name) {
    setTouched((t) => ({ ...t, [name]: true }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    if (!isValid) return;
    clearCart();
    alert("Заказ оформлен!");
    navigate("/");
  }

  // Показывать ошибку: после blur или после попытки отправки
  function showError(name) {
    return (touched[name] || submitted) && errors[name];
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <h2>Оформление заказа</h2>

      <Field
        label="ФИО"
        name="fullName"
        value={values.fullName}
        onChange={(v) => setField("fullName", v)}
        onBlur={() => markTouched("fullName")}
        error={showError("fullName")}
      />

      <Field
        label="Email"
        name="email"
        type="email"
        value={values.email}
        onChange={(v) => setField("email", v)}
        onBlur={() => markTouched("email")}
        error={showError("email")}
      />

      <Field
        label="Телефон"
        name="phone"
        type="tel"
        value={values.phone}
        onChange={(v) => setField("phone", v)}
        onBlur={() => markTouched("phone")}
        error={showError("phone")}
      />

      <Field
        label="Адрес"
        name="address"
        value={values.address}
        onChange={(v) => setField("address", v)}
        onBlur={() => markTouched("address")}
        error={showError("address")}
      />

      <label className={styles.field}>
        <span>Способ доставки</span>
        <select value={values.deliveryType} onChange={(e) => setField("deliveryType", e.target.value)}>
          <option value="courier">Курьер</option>
          <option value="pickup">Самовывоз</option>
        </select>
      </label>

      {/* Комментарий с мягким лимитом и счётчиком */}
      <label className={styles.field}>
        <span>Комментарий к заказу</span>
        <textarea
          value={values.comment}
          onChange={(e) => setField("comment", e.target.value)}
          rows={3}
          aria-describedby={overLimit ? "comment-counter comment-warning" : "comment-counter"}
        />
        <small id="comment-counter" className={styles.counter}>
          {values.comment.length} / {COMMENT_LIMIT}
        </small>
        {overLimit && (
          <span id="comment-warning" className={styles.error} role="alert">
            Рекомендуем сократить комментарий до {COMMENT_LIMIT} символов. Заказ можно отправить и так.
          </span>
        )}
      </label>

      <button type="submit" className={styles.submit}>Оформить заказ</button>
    </form>
  );
}

// Переиспользуемое поле
function Field({ label, name, type = "text", value, onChange, onBlur, error }) {
  const id = `field-${name}`;
  const errorId = `error-${name}`;
  return (
    <label className={styles.field}>
      <span>{label}</span>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={error ? styles.inputError : ""}
      />
      {error && (
        <span id={errorId} role="alert" className={styles.error}>{error}</span>
      )}
    </label>
  );
}
