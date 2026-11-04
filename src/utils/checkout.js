export const FREE_SHIPPING_OVER = 50;
export const SHIPPING_FEE = 9.99;

export const calculateTotals = (items, discountPercent = 0) => {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > FREE_SHIPPING_OVER ? 0 : SHIPPING_FEE;
  const discountAmount = (subtotal * discountPercent) / 100;
  return { subtotal, shipping, discountAmount, total: subtotal - discountAmount + shipping };
};

const isBlank = (value) => !value || !value.trim();

// كل خطوة بترجع object فيه الحقول الغلط، وفاضي يعني الخطوة سليمة
export const validateStep = (step, form) => {
  const errors = {};

  if (step === 0) {
    if (isBlank(form.firstName)) errors.firstName = 'First name is required';
    if (isBlank(form.lastName)) errors.lastName = 'Last name is required';
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) errors.email = 'Enter a valid email address';
  }

  if (step === 1) {
    if (isBlank(form.address)) errors.address = 'Address is required';
    if (isBlank(form.city)) errors.city = 'City is required';
    if (isBlank(form.country)) errors.country = 'Country is required';
  }

  if (step === 2 && form.paymentMethod === 'card') {
    if (!/^\d{13,19}$/.test(form.cardNumber.replace(/\s/g, ''))) errors.cardNumber = 'Enter a valid card number';
    if (isBlank(form.cardName)) errors.cardName = 'Cardholder name is required';
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(form.cardExpiry)) errors.cardExpiry = 'Use the format MM/YY';
    if (!/^\d{3}$/.test(form.cardCVV)) errors.cardCVV = 'Enter 3 digits';
  }

  return errors;
};
