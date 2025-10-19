const CLOUD_NAME = "dbwowblgs";
const UPLOAD_PRESET = "nj35boi7"; // Phải là unsigned preset

export const uploadToCloudinary = async (file, folderName = "uploads") => {
  if (!file) throw new Error("No file provided!");

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", UPLOAD_PRESET);
  formData.append("folder", folderName);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
    {
      method: "POST",
      body: formData,
    }
  );

  const data = await response.json();
  if (!data.secure_url) throw new Error("Upload failed!");

  return data.secure_url; // Trả về link ảnh đã upload
};
