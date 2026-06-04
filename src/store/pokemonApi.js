import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { POKEAPI_BASE_URL } from '../constants/api';

export const pokemonApi = createApi({
  reducerPath: 'pokemonApi',
  baseQuery: fetchBaseQuery({ baseUrl: `${POKEAPI_BASE_URL}/` }),
  keepUnusedDataFor: 86400,
  refetchOnReconnect: true,
  refetchOnFocus: false,

  tagTypes: ['Pokemon', 'PokemonList', 'AllPokemon', 'TypeData'],

  endpoints: (builder) => ({
    getPokemonList: builder.query({
      query: ({ limit = 20, offset = 0 } = {}) =>
        `pokemon?limit=${limit}&offset=${offset}`,
      providesTags: ['PokemonList'],
    }),
    getPokemonByName: builder.query({
      query: (name) => `pokemon/${name}`,
      providesTags: (result, error, name) => [{ type: 'Pokemon', id: name }],
    }),
    getAllPokemon: builder.query({
      query: () => 'pokemon?limit=100000&offset=0',
      providesTags: ['AllPokemon'],
    }),
    getTypeData: builder.query({
      query: (type) => `type/${type}`,
      providesTags: (result, error, type) => [{ type: 'TypeData', id: type }],
    }),
  }),
});

export const {
  useGetPokemonListQuery,
  useGetPokemonByNameQuery,
  useGetAllPokemonQuery,
  useGetTypeDataQuery,
} = pokemonApi;
