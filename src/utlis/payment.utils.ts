import axios from 'axios';

const store_id = process.env.SSL_STORE_ID!;
const store_password = process.env.SSL_STORE_PASSWORD!;

const is_live = false;

export const initiatePayment = async (paymentData: any) => {
  const url = is_live
    ? 'https://securepay.sslcommerz.com/gwprocess/v4/api.php'
    : 'https://sandbox.sslcommerz.com/gwprocess/v4/api.php';

  const response = await axios.post(
    url,
    {
      store_id,
      store_passwd: store_password,
      ...paymentData,
    },
    {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    },
  );

  return response.data;
};

// SSLCommerz payment validation

export const validatePayment = async (tran_id: string) => {
  const url = is_live
    ? 'https://securepay.sslcommerz.com/validator/api/validationserverAPI.php'
    : 'https://sandbox.sslcommerz.com/validator/api/validationserverAPI.php';

  const response = await axios.get(url, {
    params: {
      val_id: tran_id,
      store_id,
      store_passwd: store_password,
      format: 'json',
    },
  });

  return response.data;
};
