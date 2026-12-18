import React from "react";
import { Wallet } from "lucide-react";
import InstallAppButton from "./InstallAppButton";


const Navbar = () => {
    return (
        <>
            <header className="sticky top-0 z-50 w-full overflow-hidden border-b border-amber-500/20 px-5 py-5 sm:px-8 bg-emerald-400">


                <div className="pointer-events-none absolute -top-20 left-1/3 h-40 w-72 rounded-full bg-amber-500/10 blur-3xl" />

                <div className="relative flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">


                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-amber-400/30 bg-gradient-to-br from-amber-400/20 to-orange-500/10 shadow-lg shadow-amber-500/10">

                            <Wallet size={34} fill="#f59e0b" strokeWidth={1.8} />
                        </div>


                        <div className="flex flex-col gap-1">

                            <h1 className="bg-gradient-to-r from-amber-300 via-yellow-200 to-orange-400 bg-clip-text text-2xl font-extrabold tracking-tight text-transparent sm:text-3xl">
                                Expense Tracker
                            </h1>

                            <p className="text-xs font-medium tracking-wide text-blue-600 sm:text-sm">
                                Track your money, build a better tomorrow
                            </p>
                        </div>
                    </div>

                    <InstallAppButton />
                </div>
            </header>

        </>


    );
};

export default Navbar;
