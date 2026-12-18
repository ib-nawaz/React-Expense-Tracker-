
import React, { useEffect } from "react";
import { Wallet, TrendingUp, TrendingDown, Crown } from "lucide-react";
import { useSelector } from "react-redux";


const ShowBalance = () => {

    const transactions = useSelector((state) => state.expense.tracker);

    let total = transactions.map((item) => item.amount).reduce((acc, total) => acc + total, 0)
    // console.log(total)

    let income = transactions.filter(item => item.type === "income").map((item) => item.amount).reduce((acc, total) => acc + total, 0)

    let expense = transactions.filter((item) => item.type === "expense").map((item) => item.amount).reduce((acc, total) => acc + total, 0)

    return (
        <section className="relative mx-3 my-2 h-[120px] overflow-hidden rounded-2xl border border-[#E8C77A] bg-gradient-to-br from-[#FFFCF5] via-[#FFF8F0] to-[#F7EEFF] px-3 py-2 shadow-[0_5px_20px_rgba(125,80,150,0.10)] sm:mx-6 sm:px-5">


            <div className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-[#F5D9A6]/20 blur-2xl" />

            <div className="pointer-events-none absolute -bottom-10 -left-10 h-24 w-24 rounded-full bg-[#DCC4F5]/30 blur-2xl" />


            <div className="relative mb-2 flex h-6 items-center gap-2">
                <Crown size={16} className="shrink-0 text-[#C18A2C]" />

                <h2 className="text-xs font-extrabold tracking-widest text-[#4C285E] sm:text-sm">
                    BALANCE SUMMARY
                </h2>

                <div className="h-px flex-1 bg-gradient-to-r from-[#D8AE63] to-transparent" />
            </div>

            <div className="relative grid h-[76px] grid-cols-3 divide-x divide-[#E8D6EE]">

                <div className="flex min-w-0 items-center justify-center gap-2 px-1">
                    <Wallet size={20} className="shrink-0 text-[#75459B] sm:size-6" />

                    <div className="min-w-0">
                        <p className="truncate text-[10px] font-semibold text-[#80658F] sm:text-xs">
                            Balance
                        </p>

                        <h3 className="truncate text-sm font-extrabold text-[#4C285E] sm:text-lg">
                            ₹{total}
                        </h3>
                    </div>
                </div>




                <div className="flex min-w-0 items-center justify-center gap-2 px-1">
                    <TrendingUp size={20} className="shrink-0 text-[#16865B] sm:size-6" />

                    <div className="min-w-0">
                        <p className="truncate text-[10px] font-semibold text-[#648E7A] sm:text-xs">
                            Income
                        </p>

                        <h3 className="truncate text-sm font-extrabold text-[#16865B] sm:text-lg">
                            ₹{income}
                        </h3>
                    </div>
                </div>

                <div className="flex min-w-0 items-center justify-center gap-2 px-1">
                    <TrendingDown size={20} className="shrink-0 text-[#D34A4A] sm:size-6" />

                    <div className="min-w-0">
                        <p className="truncate text-[10px] font-semibold text-[#A87878] sm:text-xs">
                            Expenses
                        </p>

                        <h3 className="truncate text-sm font-extrabold text-[#D34A4A] sm:text-lg">
                            ₹{expense}
                        </h3>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default ShowBalance;
