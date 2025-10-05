import crypto from "crypto";

export function generateSignature(payload: object, privateKey: string) {
  const payloadString = JSON.stringify(payload);
  const sign = crypto.createSign("SHA256");
  sign.update(payloadString);
  sign.end();
  return sign.sign(privateKey, "base64");
}
