import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { POKEAPI_BASE_URL } from '../constants/api';

export const pokemonApi = createApi({
  reducerPath: 'pokemonApi',
  baseQuery: fetchBaseQuery({ baseUrl: `${POKEAPI_BASE_URL}/` }),
  endpoints: (builder) => ({
    getPokemonList: builder.query({
      query: ({ limit = 20, offset = 0 } = {}) =>
        `pokemon?limit=${limit}&offset=${offset}`,
    }),
    getPokemonByName: builder.query({
      query: (name) => `pokemon/${name}`,
    }),
    getAllPokemon: builder.query({
      query: () => 'pokemon?limit=100000&offset=0',
    }),
    getTypeData: builder.query({
      query: (type) => `type/${type}`,
    }),
  }),
});

export const {
  useGetPokemonListQuery,
  useGetPokemonByNameQuery,
  useGetAllPokemonQuery,
  useGetTypeDataQuery,
} = pokemonApi;
