import { PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { s3Client } from "../config/s3.js";
import ErrorHandler from "../utils/ErrorHandler.js";

import { v4 as uuidv4 } from "uuid";

const S3_BUCKET_NAME = process.env.S3_BUCKET_NAME;
console.log("S3_BUCKET_NAME:", S3_BUCKET_NAME);

export const generateUploadUrl = async (req, res, next) => {
  try {
    const { filename, filetype } = req.body;
    if (!filename || !filetype) {
      return next(new ErrorHandler("Filename and filetype are required.", 400));
    }

    const extension = filename.split(".").pop();
    const s3Key = `products/${uuidv4()}-${Date.now()}.${extension}`;

    const command = new PutObjectCommand({
      Bucket: S3_BUCKET_NAME,
      Key: s3Key,
      ContentType: filetype,
    });

    const presignedUrl = await getSignedUrl(s3Client, command, {
      expiresIn: 900,
    });

    const publicUrl = `https://${S3_BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/${s3Key}`;

    return res.status(200).json({
      success: true,
      presignedUrl,
      s3Key,
      publicUrl,
      filename,
    });
  } catch (error) {
    return next(new ErrorHandler("Could not generate presigned URl", 500));
  }
};
