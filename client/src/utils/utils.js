import axios from "axios";

export const uploadImages = async (files) => {
  try {
    // ✅ normalize input (single OR multiple)
    const fileArray = Array.isArray(files) ? files : [files];

    const uploadPromises = fileArray.map(async (file) => {
      try {
        if (!file) return null;

        console.log("Uploading file:", file);
        console.log("File type:", file.type);
        console.log("instance of File:", file instanceof File);

        // STEP 1: Get presigned URL
        const presignResponse = await axios.post(
          `${import.meta.env.VITE_API_BASE_URL}/api/pre-signed-url`,
          {
            filename: file.name,
            filetype: file.type || "application/octet-stream",
            filesize: file.size,
            folder: "blog-images",
          }
        );

        const { presignedUrl, s3Key, publicUrl } = presignResponse.data;

        // STEP 2: Upload to S3
        const uploadResult = await fetch(presignedUrl, {
          method: "PUT",
          headers: {
            "Content-Type": file.type || "application/octet-stream",
          },
          body: file,
        });

        if (!uploadResult.ok) {
          const errorXml = await uploadResult.text();
          console.error("S3 Upload Failed:", errorXml);
          throw new Error("S3 upload failed");
        }

        // ✅ success
        return {
          url: publicUrl,
          s3Key,
          filename: file.name,
        };
      } catch (error) {
        console.error("S3 Upload Error:", error);
        return null;
      }
    });

    const results = await Promise.all(uploadPromises);

    // ✅ filter failed uploads
    const filtered = results.filter(Boolean);

    // 🔥 return single object if single input
    return Array.isArray(files) ? filtered : filtered[0] || null;
  } catch (error) {
    console.error("UploadImages Error:", error);
    return Array.isArray(files) ? [] : null;
  }
};