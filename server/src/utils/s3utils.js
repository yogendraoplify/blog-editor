import { GetObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { s3Client } from "../config/s3.js";

const S3_BUCKET_NAME = process.env.S3_BUCKET_NAME;

export async function getSignedReadUrl(s3Key) {
  if (!s3Key) return null;

  const command = new GetObjectCommand({
    Bucket: S3_BUCKET_NAME,
    Key: s3Key,
  });

  const url = await getSignedUrl(s3Client, command, { expiresIn: 86400 });

  return url;
}

export async function deleteS3Object(s3Key) {
  if (!s3Key) {
    console.warn("Attempted to delete S3 object with null key.");
    return;
  }

  try {
    const command = new DeleteObjectCommand({
      Bucket: S3_BUCKET_NAME,
      Key: s3Key,
    });

    await s3Client.send(command);
    console.log(`Successfully deleted S3 object: ${s3Key}`);
  } catch (error) {
    console.error(`Error deleting S3 object ${s3Key}:`, error);
  }
}
