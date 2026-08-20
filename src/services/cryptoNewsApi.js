import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const cryptoNewsHeaders = {
  'x-rapidapi-key': 'YOUR_RAPIDAPI_KEY',
  'x-rapidapi-host': 'news-api14.p.rapidapi.com',
};

export const cryptoNewsApi = createApi({
  reducerPath: 'cryptoNewsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://news-api14.p.rapidapi.com',
    prepareHeaders: (headers) => {
      headers.set('x-rapidapi-key', cryptoNewsHeaders['x-rapidapi-key']);
      headers.set('x-rapidapi-host', cryptoNewsHeaders['x-rapidapi-host']);
      return headers;
    },
  }),
  endpoints: (builder) => ({
    getCryptoNews: builder.query({
      query: ({ newsCategory, count }) => `/search?q=${newsCategory}&count=${count}`,
    }),
  }),
});

export const { useGetCryptoQuery } = cryptoNewsApi;