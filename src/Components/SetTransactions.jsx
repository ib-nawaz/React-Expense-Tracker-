
import React, { useState, useEffect, useRef } from "react";
import { BadgePlus, Plus } from "lucide-react";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux"
import { addTrackExpense } from "../Features/ExpenseTracker/expSlice"



const SetTransactions = () => {

    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");
    const [type, setType] = useState("");
    const [category, setCategory] = useState("");
    const date = new Date().toLocaleDateString();

    const [isIncome, setisIncome] = useState(false)



    const dispatch = useDispatch()

    const addMoneyHandler = (e) => {
        e.preventDefault()

        if (!title.trim() || !amount || !type || !category) {
            toast.error("Please fill all fields!")
            return
        }

        dispatch(addTrackExpense({
            title,
            date,
            amount: Number(amount),
            type,
            category,
        }))

        // console.log({ title, date, amount, type, category })

        toast.success("Transaction added!");
        setTitle("")
        setAmount("");
        setType("");
        setCategory("");
    }

    const inputRef = useRef(null)
    useEffect(() => {
        inputRef.current?.focus();
    }, []);


    const inputStyle =
        "w-full min-w-0 rounded-xl border border-[#E5D6EA] bg-white/80 px-3 py-2.5 text-sm outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100";

    const labelStyle =
        "text-xs font-semibold text-[#594663] sm:text-sm";

    return (
        <section className="mx-3 my-2 min-h-[340px] rounded-2xl border border-amber-200 bg-gradient-to-br from-[#FFFCF5] via-[#FFF8F0] to-[#F7EEFF] p-3 shadow-md sm:mx-6 sm:min-h-[300px] sm:p-4">

            {/* Heading */}
            <div className="mb-3 flex items-center gap-2 text-base font-bold text-emerald-600 sm:text-lg">
                <BadgePlus size={24} />
                <span>Add Transaction</span>
            </div>

            <form onSubmit={addMoneyHandler} className="flex flex-col gap-3">

                {/* Title + Amount */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                    <div className="flex min-w-0 flex-col gap-1.5">
                        <label className={labelStyle}>Title</label>

                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="e.g. Food, Salary, Travel..."
                            className={inputStyle}
                            ref={inputRef}
                        />
                    </div>

                    <div className="flex min-w-0 flex-col gap-1.5">
                        <label className={labelStyle}>Amount</label>

                        <input
                            type="number"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            placeholder="₹ Enter amount"
                            min="0"
                            className={inputStyle}
                        />
                    </div>

                </div>

                {/* Type + Category */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                    <div className="flex min-w-0 flex-col gap-1.5">
                        <label className={labelStyle}>Type</label>

                        <select
                            value={type}
                            onChange={(e) => {

                                // setType((e)=>e.target.value)

                                const selectedType = e.target.value;
                                setType(selectedType);
                                setisIncome(selectedType === "income");
                                setCategory("");
                            }}
                            className={inputStyle}
                        >
                            <option value="">Choose type</option>
                            <option value="income">Income</option>
                            <option value="expense">Expense</option>
                        </select>

                    </div>

                    <div className="flex min-w-0 flex-col gap-1.5">
                        <label className={labelStyle}>Category</label>

                        {isIncome ? (
                            <select
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                className={inputStyle}
                            >
                                <option value="">Choose category</option>
                                <option value="salary">Salary</option>
                                <option value="trading">Trading</option>
                                <option value="rent">Rent</option>
                                <option value="yt">Youtube</option>
                                <option value="other">Other</option>
                            </select>
                        ) : (
                            <select
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                className={inputStyle}
                            >
                                <option value="">Choose category</option>
                                <option value="food">Food</option>
                                <option value="car">Car</option>
                                <option value="travel">Travel</option>
                                <option value="shopping">Shopping</option>
                                <option value="other">Other</option>
                            </select>
                        )}
                    </div>

                </div>

                {/* Button */}
                <button
                    type="submit"
                    className="mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-emerald-200/60 transition-all duration-200 hover:shadow-lg active:scale-[0.98] sm:py-3"
                >
                    <Plus size={19} strokeWidth={2.5} />
                    <span>Add Transaction</span>
                </button>

            </form>
        </section>
    );
};

export default SetTransactions;
