
import React, { useState, useEffect, useRef } from "react";
import {
    List,
    Pencil,
    Trash2,
    Save,

} from "lucide-react";
import toast from "react-hot-toast";

import { useSelector, useDispatch } from "react-redux";
import { removeTrackExpense, editTracker, setTracker } from "../Features/ExpenseTracker/expSlice";
import emptyImg from "../Assests/empty.png";

const ShowTransactions = () => {

    const dispatch = useDispatch();

    const showExpenses = useSelector((state) => state.expense.tracker);

    const [id, setid] = useState(null);
    const [editamount, seteditamount] = useState(false);
    const [newAmount, setnewAmount] = useState("");
    const [newmsg, setnewmsg] = useState("");

    const startEdit = (id, amount, title) => {
        setid(id);
        seteditamount(true);
        setnewAmount(amount);
        setnewmsg(title)
        toast.success("Please Edit Your Transaction!")
    };

    const saveEdit = (id) => {

        if (newmsg.trim() === "" || String(newAmount).trim() === "") {
            toast.error("Please Put the value")
            setid(null);
            seteditamount(false);
            setnewAmount("");
            setnewmsg("")
            return
        }

        // console.log(newAmount, newmsg, id);

        dispatch(editTracker({
            id: id,
            amount: Number(newAmount),
            title: newmsg
        }))

        setid(null);
        seteditamount(false);
        setnewAmount("");
        setnewmsg("")
        toast.success("Transaction Updated")
    };


    const categoryIcons = {
        food: "🎂",
        shopping: "🛍️",
        travel: "✈️",
        salary: "💰",
        yt: "▶️",
        rent: "🏠",
        trading: "📈",
        car: "🏎️",
        other: "📦"
    };


    const numRef = useRef();

    useEffect(() => {
        if (editamount) {
            numRef.current.focus();
        }
    }, []);

    //category
    const [btn, setbtn] = useState("All")

    const filterMoney = () => {

        if (btn === "All") {
            return showExpenses
        }
        else if (btn === "Income") {
            return showExpenses.filter((item) => item.type === "income")

        } else if (btn === "Expense") {
            return showExpenses.filter((item) => item.type === "expense")
        }
    }

    const handleClearAll = () => {
        if (window.confirm("Are you sure you want to delete all your transactions?")) {
            if (showExpenses.length > 0) {
                dispatch(setTracker([]));
                toast.success("All transactions deleted successfully")
            }
            else {
                toast.error("You don't have any transactions yet")
            }
            setbtn("All");
        }
    };


    //  search 
    const [search, setsearch] = useState("")

    const searchBar = filterMoney().filter((item) =>
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        String(item.amount).includes(search)
    )
    // console.log(searchBar)

    return (
        <>
            <section className="mx-3 my-3 rounded-2xl border border-amber-200 bg-gradient-to-br from-[#FFFCF5] via-[#FFF8F0] to-[#F7EEFF] p-3 shadow-md sm:mx-6 sm:p-4">

                <div className="mb-7 flex items-center gap-2 text-lg font-bold text-emerald-600">
                    <List size={24} strokeWidth={1.8} />
                    <span>Transactions</span>
                </div>

                <div className="flex w-full flex-col gap-4 rounded-xl bg-white px-3 py-3 shadow-sm sm:px-4 md:flex-row md:items-center md:justify-between mb-3.5">

                    {/* Filter Buttons */}
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3">

                        <button
                            onClick={() => setbtn("All")}
                            className={`rounded-lg px-3 py-2 text-sm font-medium shadow-md transition-all duration-200 sm:px-6 sm:text-base
            ${btn === "All"
                                    ? "bg-purple-600 text-white shadow-purple-200"
                                    : "bg-blue-100 text-blue-700 hover:bg-blue-200"
                                }`}
                        >
                            All
                        </button>

                        <button
                            onClick={() => setbtn("Income")}
                            className={`rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 sm:px-6 sm:text-base
            ${btn === "Income"
                                    ? "bg-purple-600 text-white shadow-purple-200"
                                    : "bg-purple-50 text-purple-700 hover:bg-purple-100"
                                }`}
                        >
                            Income
                        </button>

                        <button
                            onClick={() => setbtn("Expense")}
                            className={`rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 sm:px-6 sm:text-base
            ${btn === "Expense"
                                    ? "bg-purple-600 text-white shadow-purple-200"
                                    : "bg-rose-50 text-rose-600 hover:bg-rose-100"
                                }`}
                        >
                            Expense
                        </button>
                        <button
                            onClick={handleClearAll}
                            className={`whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 sm:px-6 sm:text-base
    ${btn === "clear"
                                    ? "bg-purple-600 text-white shadow-purple-200"
                                    : "bg-purple-50 text-purple-700 hover:bg-purple-100"
                                }`}
                        >
                            Clear All
                        </button>

                    </div>

                    {/* Search */}
                    <div className="relative w-full md:w-[30vw]">

                        <input
                            type="search"
                            value={search}
                            onChange={(e) => setsearch(e.target.value)}
                            placeholder="Search transactions..."
                            className="w-full rounded-lg border border-purple-200 bg-purple-50/50 py-2.5 pl-10 pr-4 outline-none transition-all duration-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                        />

                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-purple-400">
                            🔍
                        </span>

                    </div>

                </div>


                {filterMoney().length === 0 || search !== "" && searchBar.length === 0 ? (
                    <div className="flex justify-center">
                        <img
                            src={emptyImg}
                            alt="No Transactions"
                            className="mb-5 w-full max-w-md object-contain"
                        />
                    </div>
                ) : (

                    (search === "" ? filterMoney() : searchBar).map((item) => (

                        <div key={item.id} className="mb-3.5 flex flex-col gap-3">

                            <div className="flex flex-col gap-3 rounded-xl border border-[#E5D6EA] bg-white/70 p-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:flex-row sm:items-center sm:justify-between sm:p-4">

                                {/* Left */}
                                <div className="flex min-w-0 flex-1 items-center gap-3">

                                    {/* Category Icon */}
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

                                    {/* Title + Category + Date */}
                                    <div className="min-w-0 flex-1">

                                        {/* Title */}
                                        {editamount && id === item.id ? (
                                            <input
                                                type="text"
                                                value={newmsg}
                                                onChange={(e) => setnewmsg(e.target.value)}
                                                className="w-full min-w-0 rounded-lg border-2 border-purple-300 bg-white px-2.5 py-2 text-sm text-gray-800 outline-none transition-all duration-300 placeholder:text-purple-300 focus:border-purple-600 focus:ring-4 focus:ring-purple-100 hover:border-purple-400"
                                                onKeyDown={(e) => { e.key === "Enter" && saveEdit(item.id) }}

                                            />
                                        ) : (
                                            <div className={`truncate text-sm font-bold capitalize ${item.type === "income"
                                                ? "text-emerald-500"
                                                : "text-rose-400"
                                                }`}>
                                                {item.title}
                                            </div>
                                        )}

                                        {/* Category + Date */}
                                        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs">

                                            <span className="capitalize text-purple-500">
                                                {item.category}
                                            </span>

                                            <span className="text-gray-400">•</span>

                                            <span className="text-gray-500">
                                                {item.date}
                                            </span>

                                        </div>

                                    </div>

                                </div>

                                {/* Right */}
                                <div className="flex w-full items-center justify-between gap-2 sm:w-auto sm:justify-end sm:gap-3">

                                    {/* Amount */}
                                    <div className={`flex min-w-0 flex-1 items-center gap-1 whitespace-nowrap text-sm font-bold sm:flex-initial ${item.type === "income"
                                        ? "text-emerald-600"
                                        : "text-rose-500"
                                        }`}>
                                        <span>{item.type === "income" ? "+" : "-"} ₹</span>

                                        {editamount && id === item.id ? (
                                            <input
                                                type="number"
                                                value={newAmount}
                                                onChange={(e) => setnewAmount(e.target.value)}
                                                className="w-full min-w-0 max-w-[140px] rounded-lg border-2 border-purple-300 bg-white px-2.5 py-2 text-sm text-gray-800 outline-none transition-all duration-300 placeholder:text-purple-300 focus:border-purple-600 focus:ring-4 focus:ring-purple-100 hover:border-purple-400 sm:w-28"
                                                ref={numRef}
                                                onKeyDown={(e) => e.key === "Enter" && saveEdit(item.id)}

                                            />
                                        ) : (
                                            <span>
                                                {item.amount.toLocaleString("en-IN")}
                                            </span>
                                        )}
                                    </div>

                                    {/* Edit + Delete */}
                                    <div className="flex shrink-0 items-center gap-2">

                                        {editamount && id === item.id ? (
                                            <button
                                                type="button"
                                                title="Save transaction"
                                                className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-400 text-amber-600 transition-transform duration-300 hover:scale-105"
                                                onClick={() => { saveEdit(item.id) }}
                                            >
                                                <Save size={16} />
                                            </button>
                                        ) : (
                                            <button
                                                type="button"
                                                title="Edit transaction"
                                                className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-200 text-amber-600 transition-transform duration-300 hover:scale-105"
                                                onClick={() => { startEdit(item.id, item.amount, item.title) }}
                                            >
                                                <Pencil size={16} />
                                            </button>
                                        )}

                                        <button
                                            className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-200 text-red-700 transition-transform duration-300 hover:scale-105"
                                            onClick={() =>
                                                (window.confirm("Are You Sure You Want to Delete Your Track ??"))
                                                    ? dispatch(removeTrackExpense(item.id))
                                                    : ""
                                            }
                                        >
                                            <Trash2 size={16} />
                                        </button>

                                    </div>

                                </div>

                            </div>

                        </div >

                    ))
                )}

            </section >
        </>
    );
};

export default ShowTransactions;
