import { createSlice, nanoid } from "@reduxjs/toolkit"
import toast from "react-hot-toast"

const initialState = {
    tracker: []
}

export const expenseSlice = createSlice({ //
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
            toast.success("Transaction Deleted Successfulyy!!")
        },

        setTracker: (state, action) => { //ye localStorage keliye hai 
            state.tracker = action.payload
        },

        editTracker: (state, action) => {

            //    const id = action.payload.
            // const amount = action.payload.amount
            // const title = action.payload.title

            const { id, amount, title } = action.payload // ye destrucuture karne par kyun saath mai 1 se jada data a raha hai 

            state.tracker = state.tracker.map((trackitem) =>
                trackitem.id === id
                    ? { ...trackitem, amount: Number(amount), title }
                    : trackitem
            )

        },

        filterTransactions: (state, action) => {
            // state.tracker =
        },

        adjustMoney: (state, track) => {
            //state.tracker = 
        }
    }
})

export const { addTrackExpense, removeTrackExpense, setTracker, editTracker, adjustMoney } = expenseSlice.actions

export default expenseSlice.reducer ///

