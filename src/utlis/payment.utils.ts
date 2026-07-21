import SSLCommerzPayment from 'sslcommerz-lts';

const store_id = process.env.SSL_STORE_ID!;
const store_passwd = process.env.SSL_STORE_PASSWORD!;

const is_live = false;

const initiatePayment = async (paymentData: any) => {
  const sslcz = new SSLCommerzPayment(store_id, store_passwd, is_live);

  const apiResponse = await sslcz.init(paymentData);

  return apiResponse;
};

export { initiatePayment };
