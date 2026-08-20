import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
const baseUrl = "https://api.coingecko.com/api/v3";

export const exchangesApi = createApi({
  reducerPath: "exchangesApi",
  baseQuery: fetchBaseQuery({ baseUrl }),

  endpoints: (builder) => ({
    getExchanges: builder.query({
      query: (count = 20) => `/exchanges?per_page=${count}&page=1`,
    }),
  }),
});

export const { useGetExchangesQuery } = exchangesApi;