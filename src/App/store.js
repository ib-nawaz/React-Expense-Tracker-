import { configureStore } from "@reduxjs/toolkit"

import expenseReducer from "../Features/ExpenseTracker/expSlice" //

export const store = configureStore({
    reducer: {
        expense: expenseReducer //
    }
})