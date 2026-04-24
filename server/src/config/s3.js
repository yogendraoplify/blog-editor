import { S3Client } from "@aws-sdk/client-s3";

const AWS_REGION = process.env.AWS_REGION;

// if (!process.env.AWS_ACCESS_KEY || !process.env.AWS_SECRET_KEY || !AWS_REGION) {
//   throw new Error("Missing S3 environment variables!");
// }

const s3Client = new S3Client({
  region: AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY,
    secretAccessKey: process.env.AWS_SECRET_KEY,
  },
});

export { s3Client };
