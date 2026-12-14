
import React, { useState } from "react";
import {
    List,
    Search,
    Pencil,
    Trash2,
} from "lucide-react";

import { useSelector, useDispatch } from "react-redux"
import { removeTrackExpense, editTracker } from "../Features/ExpenseTracker/expSlice"
import emptyImg from "../Assests/empty.png"


const ShowTransactions = () => {

    const dispatch = useDispatch()

    const showExpenses = useSelector((state) => state.expense.tracker)

    const [id, setid] = useState(null)
    const [editamount, seteditamount] = useState("")

    const categoryIcons = {
        food: "🎂",
        shopping: "🛍️",
        travel: "✈️",
        salary: "💰",
        other: "📦"
    }

    return (
        <>
            <section className="mx-3 my-3 rounded-2xl border border-amber-200 bg-gradient-to-br from-[#FFFCF5] via-[#FFF8F0] to-[#F7EEFF] p-3 shadow-md sm:mx-6 sm:p-4">


                <div className="flex items-center gap-2 text-lg font-bold mb-7 text-emerald-600">
                    <List size={24} strokeWidth={1.8} />
                    <span>Transactions</span>
                </div>


                {showExpenses.length === 0 ? (
                    <div className="flex justify-center">
                        <img
                            src={emptyImg}
                            alt="No Transactions"
                            className="w-full max-w-md object-contain mb-5"
                        />
                    </div>
                ) : (

                    showExpenses.map((item) => (
                        <div className="flex flex-col gap-3 mb-3.5">

                            <div
                                key={item.id}
                                className="flex flex-col gap-3 rounded-xl border border-[#E5D6EA] bg-white/70 p-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:flex-row sm:items-center sm:justify-between sm:p-4"
                            >
                                {/* Left */}
                                <div className="flex min-w-0 items-center gap-3 ">
                                    <div
                                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xl ${item.type === "income"
                                            ? "bg-emerald-500"
                                            : "bg-rose-400"
                                            }`}
                                    >
                                        <div>
                                            {categoryIcons[item.category]}
                                        </div>
                                    </div>

                                    <div className="min-w-0">
                                        <div className={`truncate text-sm font-bold text-[#594663] capitalize ${item.type === "income"
                                            ? "text-emerald-500"
                                            : "text-rose-400"
                                            }`}>

                                            {item.title.length < 4 ? `ㅤ${item.title}ㅤ` : item.title}
                                        </div>

                                        <div className={`mt-1 flex flex-wrap items-center gap-2 text-xs ${item.type === "income"
                                            ? "text-emerald-500"
                                            : "text-rose-400"
                                            }`}>
                                            <span className="capitalize">{item.type}</span>
                                            <span className="text-gray-400">•</span>
                                            <span className="text-gray-500">{item.date}</span>
                                        </div>

                                    </div>

                                </div>

                                {/* Right */}

                                <div className="flex w-full items-center justify-between gap-2 sm:w-auto sm:justify-end sm:gap-3">

                                    <div
                                        className={`whitespace-nowrap text-sm font-bold ${item.type === "income"
                                            ? "text-emerald-600"
                                            : "text-rose-500"
                                            }`}
                                    >
                                        {item.type === "income" ? "+" : "-"} ₹{" "}

                                        {item.amount.toLocaleString("en-IN")}
                                    </div>

                                    {/* Edit + Delete */}

                                    <div className="flex shrink-0 items-center gap-2">
                                        <button
                                            type="button"
                                            title="Edit transaction"
                                            className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-200 text-amber-600 transition-transform duration-300 hover:scale-105"
                                            onClick={() => {
                                                setid(item.id)
                                                seteditamount(item.editamount)
                                            }}
                                        >

                                            <Pencil size={16} />
                                        </button>

                                        <button
                                            className="flex h-9 w-9 items-center justify-center rounded-lg text-red-700 bg-red-200 transition-transform duration-300 hover:scale-105 "
                                            onClick={() =>
                                                (window.confirm("Are You Sure You Want to Delete Your Track ??")) ?
                                                    dispatch(removeTrackExpense(item.id))
                                                    : ""
                                            }
                                        >
                                            <Trash2 size={16} />
                                        </button>

                                    </div>
                                </div>
                            </div>
                        </div>

                    ))
                )}
            </section >
        </>
    )
}

export default ShowTransactions
