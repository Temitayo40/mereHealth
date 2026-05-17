/* eslint-disable @typescript-eslint/no-explicit-any */
// src/hooks/useSubmitContact.ts
import { useMutation } from "@tanstack/react-query";
import type { ContactFormData, NewsletterData } from "./type.dt";
import apiClient from "../lib/axios";

export const useSubmitContact = (options?: any) => {
  return useMutation({
    mutationFn: async ({ data }: { data: ContactFormData }) => {
      const response = await apiClient.post("/api/contact", data);
      return response.data;
    },
    ...options,
  });
};

export const useSubscribeNewsletter = (options?: any) => {
  return useMutation({
    mutationFn: async ({ data }: { data: NewsletterData }) => {
      const response = await apiClient.post("/api/newsLetter", data);
      return response.data;
    },
    ...options,
  });
};
