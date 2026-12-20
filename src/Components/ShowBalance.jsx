import React, { useMemo } from "react";
import { Wallet, TrendingUp, TrendingDown, Crown } from "lucide-react";
import { useSelector } from "react-redux";

const ShowBalance = () => {
    const transactions = useSelector((state) => state.expense.tracker);

    const total = useMemo(() => {
        return transactions
            .map((item) => item.amount)
            .reduce((acc, amount) => acc + amount, 0);
    }, [transactions]);

    const income = useMemo(() => {
        return transactions
            .filter((item) => item.type === "income")
            .map((item) => item.amount)
            .reduce((acc, amount) => acc + amount, 0);
    }, [transactions]);

    const expense = useMemo(() => {
        return transactions
            .filter((item) => item.type === "expense")
            .map((item) => item.amount)
            .reduce((acc, amount) => acc + amount, 0);
    }, [transactions]);

    // 1250000 ko 12,50,000 dikhata hai (padhne mein easy)
    const formatAmount = ((num) =>
        num.toLocaleString("en-IN"));

    return (
        <section className="relative mx-3 my-2 min-h-[120px] overflow-hidden rounded-2xl border border-[#E8C77A] bg-gradient-to-br from-[#FFFCF5] via-[#FFF8F0] to-[#F7EEFF] px-3 py-3 shadow-[0_5px_20px_rgba(125,80,150,0.10)] sm:mx-6 sm:px-5">

            <div className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-[#F5D9A6]/20 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-10 -left-10 h-24 w-24 rounded-full bg-[#DCC4F5]/30 blur-2xl" />

            {/* Heading */}
            <div className="relative mb-3 flex items-center gap-2">
                <Crown size={16} className="shrink-0 text-[#C18A2C]" />

                <h2 className="text-xs font-extrabold tracking-widest text-[#4C285E] sm:text-sm">
                    BALANCE SUMMARY
                </h2>

                <div className="h-px flex-1 bg-gradient-to-r from-[#D8AE63] to-transparent" />
            </div>

            {/* 3 columns */}
            <div className="relative grid grid-cols-3 divide-x divide-[#E8D6EE]">

                {/* Balance */}
                <div className="flex min-w-0 flex-col items-center justify-center gap-1 px-1 text-center sm:flex-row sm:gap-2 sm:px-3 sm:text-left">
                    <Wallet size={20} className="shrink-0 text-[#75459B] sm:h-6 sm:w-6" />

                    <div className="min-w-0">
                        <p className="text-[10px] font-semibold text-[#80658F] sm:text-xs">
                            Balance
                        </p>
                        <h3 className="break-all text-[13px] font-extrabold leading-tight text-[#4C285E] sm:text-lg">
                            ₹{formatAmount(total)}
                        </h3>
                    </div>
                </div>

                {/* Income */}
                <div className="flex min-w-0 flex-col items-center justify-center gap-1 px-1 text-center sm:flex-row sm:gap-2 sm:px-3 sm:text-left">
                    <TrendingUp size={20} className="shrink-0 text-[#16865B] sm:h-6 sm:w-6" />

                    <div className="min-w-0">
                        <p className="text-[10px] font-semibold text-[#648E7A] sm:text-xs">
                            Income
                        </p>
                        <h3 className="break-all text-[13px] font-extrabold leading-tight text-[#16865B] sm:text-lg">
                            ₹{formatAmount(income)}
                        </h3>
                    </div>
                </div>

                {/* Expenses */}
                <div className="flex min-w-0 flex-col items-center justify-center gap-1 px-1 text-center sm:flex-row sm:gap-2 sm:px-3 sm:text-left">
                    <TrendingDown size={20} className="shrink-0 text-[#D34A4A] sm:h-6 sm:w-6" />

                    <div className="min-w-0">
                        <p className="text-[10px] font-semibold text-[#A87878] sm:text-xs">
                            Expenses
                        </p>
                        <h3 className="break-all text-[13px] font-extrabold leading-tight text-[#D34A4A] sm:text-lg">
                            ₹{formatAmount(expense)}
                        </h3>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default ShowBalance;