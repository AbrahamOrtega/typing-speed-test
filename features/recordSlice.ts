import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "@/app/store";

export interface RecordState {
  record: number;
  oldRecord: number;
}

const initialState: RecordState = {
  record: 0,
  oldRecord: 0,
};

const recordSlice = createSlice({
  name: "record",
  initialState,
  reducers: {
    setRecord: (state, action: PayloadAction<number>) => {
      state.record = action.payload;
    },
    setOldRecord: (state, action: PayloadAction<number>) => {
      state.oldRecord = action.payload;
    }
  },
});

export const { setRecord, setOldRecord } = recordSlice.actions;

export const selectRecord = (state: RootState) => state.record.record;
export const selectOldRecord = (state: RootState) => state.record.oldRecord

export default recordSlice.reducer;
