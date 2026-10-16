
const CheckoutObjects = {
    url_env: 'https://demowebshop.tricentis.com/',
    productItems: '.product-item',
    productLinks: '.product-title a',
    addToCartButton: '.product-box-add-to-cart-button',
    shoppingCartLink: '#topcartlink a[href="/cart"]',
    termsCheckbox: '#termsofservice',
    checkoutButton: '#checkout',
   billingAddressSelect: '#billing-address-select',

    billingFirstName: '#BillingNewAddress_FirstName',
    billingLastName: '#BillingNewAddress_LastName',
    billingEmail: '#BillingNewAddress_Email',
    billingCountry: '#BillingNewAddress_CountryId',
    billingCity: '#BillingNewAddress_City',
    billingAddress: '#BillingNewAddress_Address1',
    billingZipCode: '#BillingNewAddress_ZipPostalCode',
    billingPhone: '#BillingNewAddress_PhoneNumber',

    billingContinue: '#billing-buttons-container .new-address-next-step-button',
    shippingContinue: '#shipping-buttons-container .new-address-next-step-button',
    shippingMethod: 'input[name="shippingoption"]',
    shippingContinueButton: '#shipping-method-buttons-container .shipping-method-next-step-button',
    paymentMethod: 'input[name="paymentmethod"]',
    paymentContinueButton: '#payment-method-buttons-container .payment-method-next-step-button',
    paymentInfoContinue: '#payment-info-buttons-container .payment-info-next-step-button',
    confirmOrderButton: '#confirm-order-buttons-container .confirm-order-next-step-button',
    orderConfirmation: '.order-completed',
    orderNumber: '.order-number',
    myAccountLink: 'a[href="/customer/info"]',
    ordersLink: 'a[href="/customer/orders"]',
    orderList: '.order-list'

};

export default CheckoutObjects;
