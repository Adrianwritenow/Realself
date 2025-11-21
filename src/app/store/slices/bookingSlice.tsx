import { PayloadAction, createSlice } from "@reduxjs/toolkit";

interface BookingState {
  selectedTimeslot: string | null;
}

const initialState: BookingState = {
  selectedTimeslot: null,
};

const bookingSlice = createSlice({
  name: "booking",
  initialState,
  reducers: {
    setTimeslot(state, action: PayloadAction<string>) {
      state.selectedTimeslot = action.payload;
    },
    resetBooking(state) {
      state.selectedTimeslot = null;
    },
  },
});

export const { setTimeslot, resetBooking } = bookingSlice.actions;
export default bookingSlice.reducer;
