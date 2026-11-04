import { describe, expect, it } from 'vitest';
import { calculateTotals, validateStep } from './checkout';

const validForm = {
  firstName: 'Sara',
  lastName: 'Khoury',
  email: 'sara@example.com',
  address: '1 Main St',
  city: 'Beirut',
  country: 'Lebanon',
  paymentMethod: 'card',
  cardNumber: '4242 4242 4242 4242',
  cardName: 'Sara Khoury',
  cardExpiry: '12/30',
  cardCVV: '123',
};

describe('calculateTotals', () => {
  it('charges shipping at or below the free shipping limit', () => {
    const totals = calculateTotals([{ price: 25, quantity: 2 }]);
    expect(totals.subtotal).toBe(50);
    expect(totals.shipping).toBe(9.99);
    expect(totals.total).toBeCloseTo(59.99);
  });

  it('gives free shipping above the limit', () => {
    expect(calculateTotals([{ price: 50.01, quantity: 1 }]).shipping).toBe(0);
  });

  it('applies the discount to the subtotal only', () => {
    const totals = calculateTotals([{ price: 20, quantity: 1 }], 10);
    expect(totals.discountAmount).toBe(2);
    expect(totals.total).toBeCloseTo(27.99);
  });

  it('keeps shipping free when a discount drops the total below the limit', () => {
    const totals = calculateTotals([{ price: 60, quantity: 1 }], 20);
    expect(totals.shipping).toBe(0);
    expect(totals.total).toBe(48);
  });
});

describe('validateStep', () => {
  it('accepts a complete form on every step', () => {
    [0, 1, 2, 3].forEach((step) => expect(validateStep(step, validForm)).toEqual({}));
  });

  it('rejects blank personal details and a bad email', () => {
    const errors = validateStep(0, { ...validForm, firstName: '  ', lastName: '', email: 'sara@' });
    expect(Object.keys(errors).sort()).toEqual(['email', 'firstName', 'lastName']);
  });

  it('requires the shipping address fields', () => {
    const errors = validateStep(1, { ...validForm, address: '', city: '', country: '' });
    expect(Object.keys(errors).sort()).toEqual(['address', 'city', 'country']);
  });

  it('rejects invalid card details', () => {
    const errors = validateStep(2, {
      ...validForm,
      cardNumber: '1234',
      cardName: '',
      cardExpiry: '13/30',
      cardCVV: '12',
    });
    expect(Object.keys(errors).sort()).toEqual(['cardCVV', 'cardExpiry', 'cardName', 'cardNumber']);
  });

  it('skips card checks for cash on delivery', () => {
    expect(validateStep(2, { ...validForm, paymentMethod: 'cash', cardNumber: '' })).toEqual({});
  });
});
