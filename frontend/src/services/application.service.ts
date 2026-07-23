import api from "../api/api";

export const getApplications = async () => {
  const { data } = await api.get("/applications");
  return data;
};

export const applyJob = async (jobId: string) => {
  const { data } = await api.post("/applications", {
    jobId,
  });

  return data;
};

export const updateStatus = async (
  id: string,
  status: string
) => {
  const { data } = await api.patch(`/applications/${id}`, {
    status,
  });

  return data;
};

export const deleteApplication = async (id: string) => {
  const { data } = await api.delete(`/applications/${id}`);
  return data;
};