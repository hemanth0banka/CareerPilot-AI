import api from "../api/api";

export const uploadResume = async (file: File) => {
  const formData = new FormData();
  formData.append("resume", file);

  const { data } = await api.post("/resume/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return data;
};

export const getResume = async () => {
  const { data } = await api.get("/resume");
  return data;
};