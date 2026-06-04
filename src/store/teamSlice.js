import { createSlice } from '@reduxjs/toolkit';

export const MAX_TEAM_SIZE = 6;

const teamSlice = createSlice({
  name: 'team',
  initialState: { members: [] },
  reducers: {
    addToTeam: (state, { payload: name }) => {
      if (state.members.length < MAX_TEAM_SIZE && !state.members.includes(name)) {
        state.members.push(name);
      }
    },
    removeFromTeam: (state, { payload: name }) => {
      state.members = state.members.filter((n) => n !== name);
    },
    reorderTeam: (state, { payload }) => {
      state.members = payload;
    },
  },
});

export const { addToTeam, removeFromTeam, reorderTeam } = teamSlice.actions;

export const selectTeam = (state) => state.team.members;

export default teamSlice.reducer;
