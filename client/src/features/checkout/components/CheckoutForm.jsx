import { useForm } from "react-hook-form";
import styled from "styled-components";
import { useCreateOrder } from "../../order/hooks/useCreateOrder";

const FormWrapper = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.75rem 1rem;
  background-color: ${({ theme }) => theme.cards.default.backgroundColor};
  color: ${({ theme }) => theme.colors.text};
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 1rem;
  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 4px ${({ theme }) => theme.colors.primary}33;
  }
`;

const Label = styled.label`
  font-weight: 600;
  margin-bottom: 0.3rem;
  display: block;
`;

const ErrorText = styled.span`
  color: red;
  font-size: 0.85rem;
`;

const SubmitBtn = styled.button`
  margin-top: 1rem;
  padding: 0.9rem;
  border: none;
  border-radius: 8px;
  background: ${({ theme }) => theme.colors.primary};
  color: white;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.secondary};
  }
`;
const Select = styled.select`
  width: 100%;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 1rem;
  padding: 0.75rem 1rem;
  appearance: none;
  background-color: ${({ theme }) => theme.cards.default.backgroundColor};
  color: ${({ theme }) => theme.colors.text};
  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 4px ${({ theme }) => theme.colors.primary}33;
  }

  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.text};
`;

const Option = styled.option`
  color: ${({ theme }) => theme.colors.text};
  background-color: ${({ theme }) => theme.cards.default.backgroundColor};
`;

function CheckoutForm({ product }) {
  const { register, formState, handleSubmit, watch } = useForm();
  const { createOrder, isCreating } = useCreateOrder();
  const { errors } = formState;

  // Watch payment method to conditionally show fields
  const paymentMethod = watch("paymentMethod");

  const onSubmit = (data) => {
    const payload = {
      productId: product?._id || product?.id,
      quantity: data.quantity || 1,
      fullName: data.fullName,
      phone: data.phone,
      country: data.country,
      city: data.city,
      street: data.street,
      postalCode: data.postalCode,
      notes: data.notes || "",
      guestEmail: data.guestEmail || "",
      guestName: data.fullName,
      paymentMethod: data.paymentMethod,
      provider: data.paymentMethod === "cash" ? "cash" : data.provider,
      paymentID: data.paymentMethod === "cash" ? "" : data.paymentID,
      payerEmail:
        data.paymentMethod === "cash" ? data.guestEmail : data.payerEmail,
      card: data.paymentMethod === "card" ? data.card : "",
      receiptUrl: data.paymentMethod === "cash" ? "" : data.receiptUrl,
    };

    createOrder(payload);
  };

  return (
    <FormWrapper onSubmit={handleSubmit(onSubmit)}>
      {/* Shipping Fields */}
      <div>
        <Label htmlFor="fullName">Full Name</Label>
        <Input
          type="text"
          id="fullName"
          {...register("fullName", { required: "Full name is required" })}
        />
        {errors?.fullName && <ErrorText>{errors.fullName.message}</ErrorText>}
      </div>

      <div>
        <Label htmlFor="phone">Phone Number</Label>
        <Input
          type="text"
          id="phone"
          {...register("phone", { required: "Phone is required" })}
        />
        {errors?.phone && <ErrorText>{errors.phone.message}</ErrorText>}
      </div>

      <div>
        <Label htmlFor="country">Country</Label>
        <Input
          type="text"
          id="country"
          {...register("country", { required: "Country is required" })}
        />
        {errors?.country && <ErrorText>{errors.country.message}</ErrorText>}
      </div>

      <div>
        <Label htmlFor="city">City</Label>
        <Input
          type="text"
          id="city"
          {...register("city", { required: "City is required" })}
        />
        {errors?.city && <ErrorText>{errors.city.message}</ErrorText>}
      </div>

      <div>
        <Label htmlFor="street">Street</Label>
        <Input
          type="text"
          id="street"
          {...register("street", { required: "Street is required" })}
        />
        {errors?.street && <ErrorText>{errors.street.message}</ErrorText>}
      </div>

      <div>
        <Label htmlFor="postalCode">Postal Code</Label>
        <Input
          type="text"
          id="postalCode"
          {...register("postalCode", { required: "Postal code is required" })}
        />
        {errors?.postalCode && (
          <ErrorText>{errors.postalCode.message}</ErrorText>
        )}
      </div>

      <div>
        <Label htmlFor="notes">Notes (optional)</Label>
        <Input type="text" id="notes" {...register("notes")} />
      </div>

      {/* Guest Checkout */}
      <div>
        <Label htmlFor="guestEmail">Email (for guests)</Label>
        <Input type="email" id="guestEmail" {...register("guestEmail")} />
      </div>

      {/* Payment */}
      <div>
        <Label htmlFor="paymentMethod">Payment Method</Label>
        <Select
          id="paymentMethod"
          {...register("paymentMethod", { required: true })}
        >
          <Option value="">Select Method</Option>
          <Option value="cash">Cash on Delivery</Option>
          <Option value="paypal">PayPal</Option>
          <Option value="stripe">Stripe</Option>
          <Option value="card">Card</Option>
        </Select>
        {errors?.paymentMethod && (
          <ErrorText>Payment method is required</ErrorText>
        )}
      </div>

      {/* Conditional Payment Fields */}
      {paymentMethod && paymentMethod !== "cash" && (
        <>
          <div>
            <Label htmlFor="provider">Payment Provider</Label>
            <Input
              type="text"
              id="provider"
              {...register("provider", { required: "Provider is required" })}
            />
            {errors?.provider && (
              <ErrorText>{errors.provider.message}</ErrorText>
            )}
          </div>

          <div>
            <Label htmlFor="paymentID">Payment ID</Label>
            <Input
              type="text"
              id="paymentID"
              {...register("paymentID", { required: "Payment ID is required" })}
            />
            {errors?.paymentID && (
              <ErrorText>{errors.paymentID.message}</ErrorText>
            )}
          </div>

          <div>
            <Label htmlFor="payerEmail">Payer Email</Label>
            <Input
              type="email"
              id="payerEmail"
              {...register("payerEmail", {
                required: "Payer email is required",
              })}
            />
            {errors?.payerEmail && (
              <ErrorText>{errors.payerEmail.message}</ErrorText>
            )}
          </div>

          {paymentMethod === "card" && (
            <div>
              <Label htmlFor="card">Card (Last 4 digits)</Label>
              <Input
                type="text"
                id="card"
                {...register("card", {
                  required: "Card last 4 digits required",
                })}
              />
              {errors?.card && <ErrorText>{errors.card.message}</ErrorText>}
            </div>
          )}

          <div>
            <Label htmlFor="receiptUrl">Receipt URL</Label>
            <Input type="url" id="receiptUrl" {...register("receiptUrl")} />
          </div>
        </>
      )}

      {/* Quantity */}
      <div>
        <Label htmlFor="quantity">Quantity</Label>
        <Input
          type="number"
          id="quantity"
          min="1"
          defaultValue={1}
          {...register("quantity", { valueAsNumber: true })}
        />
      </div>

      <SubmitBtn type="submit" disabled={isCreating}>
        {isCreating ? "Placing Order..." : "Order Now"}
      </SubmitBtn>
    </FormWrapper>
  );
}

export default CheckoutForm;
