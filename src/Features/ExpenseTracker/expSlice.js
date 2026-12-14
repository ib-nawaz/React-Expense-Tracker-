import { createSlice, nanoid } from "@reduxjs/toolkit"

const initialState = {
    tracker: []
}

export const expenseSlice = createSlice({
    name: "TRACKER",
    initialState,

    reducers: {
        addTrackExpense: (state, action) => {
            const track = {
                id: nanoid(),
                ...action.payload
            }

            state.tracker.unshift(track)
        },

        removeTrackExpense: (state, action) => {
            state.tracker = state.tracker.filter((item) =>
                item.id !== action.payload
            )
        },

        setTracker: (state, action) => { //ye localStorage keliye hai 
            state.tracker = action.payload
        },

        editTracker: (state, action) => {
            
            const { id, amount } = action.payload
            
            state.tracker = state.tracker.map((trackitem) =>
                trackitem.id === id
                    ? { ...trackitem, amount: Number(amount) }
                    : trackitem
            )
        },

        adjustMoney: (state, track) => {
            //
        }
    }
})

export const { addTrackExpense, removeTrackExpense, setTracker, editTracker, adjustMoney } = expenseSlice.actions

export default expenseSlice.reducer

