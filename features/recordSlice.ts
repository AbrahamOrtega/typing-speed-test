import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "@/app/store";

export interface RecordState {
  record: number;
}

const initialState: RecordState = {
  record: 0,
};

const recordSlice = createSlice({
  name: "record",
  initialState,
  reducers: {
    setRecord: (state, action: PayloadAction<number>) => {
      state.record = action.payload;
    },
  },
});

export const { setRecord } = recordSlice.actions;

export const selectRecord = (state: RootState) => state.record.record;

export default recordSlice.reducer;
