export const parseQrPayload = (value: string) => {
  try {
    return JSON.parse(value);
  } catch (err) {
    return { token: value };
  }
};

