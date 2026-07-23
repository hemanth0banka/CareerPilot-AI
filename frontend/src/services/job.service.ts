import api from "../api/api";
import type { Job } from "../types";

export const getJobs = async (): Promise<Job[]> => {
  const { data } = await api.get("/jobs");
  return data;
};

export const saveJob = async (jobId: string) => {
  const { data } = await api.post("/saved-jobs", {
    jobId,
  });

  return data;
};

export const generateResume = async (jobId: string) => {
  const { data } = await api.post("/resume/generate", {
    jobId,
  });

  return data;
};

export const generateCoverLetter = async (jobId: string) => {
  const { data } = await api.post("/cover-letter/generate", {
    jobId,
  });

  return data;
};

export const getSavedJobs = async () => {
  const { data } = await api.get("/saved-jobs");
  return data;
};

export const getApplications = async () => {
  const { data } = await api.get("/applications");
  return data;
};

export const getCompanies = async () => {
  const { data } = await api.get("/companies");
  return data;
};

export const getGeneratedResumes = async () => {
  const { data } = await api.get("/resume/generated");
  return data;
};