"use client";

import React, { useState } from "react";
import { Calculator, IndianRupee, ShieldCheck, CheckCircle2 } from "lucide-react";

interface EmiCalculatorProps {
  defaultPrice?: number;
}

export default function EmiCalculator({ defaultPrice = 5000000 }: EmiCalculatorProps) {
  const [propertyPrice, setPropertyPrice] = useState(defaultPrice);
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenureYears, setTenureYears] = useState(20);

  const downPaymentAmount = Math.round((propertyPrice * downPaymentPercent) / 100);
  const loanAmount = propertyPrice - downPaymentAmount;

  // Monthly EMI Formula: E = P * r * (1 + r)^n / ((1 + r)^n - 1)
  const monthlyRate = interestRate / 12 / 100;
  const totalMonths = tenureYears * 12;

  const emi =
    loanAmount > 0 && monthlyRate > 0
      ? Math.round(
          (loanAmount *
            monthlyRate *
            Math.pow(1 + monthlyRate, totalMonths)) /
            (Math.pow(1 + monthlyRate, totalMonths) - 1)
        )
      : 0;

  const totalPayment = emi * totalMonths;
  const totalInterest = Math.max(0, totalPayment - loanAmount);
  const principalPercent = totalPayment > 0 ? Math.round((loanAmount / totalPayment) * 100) : 0;
  const interestPercent = 100 - principalPercent;

  return (
    <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-sm">
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
        <div className="w-10 h-10 rounded-xl bg-[#0E1E2E] flex items-center justify-center text-[#C09028]">
          <Calculator className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-serif font-bold text-xl text-[#0E1E2E]">
            Home Loan & Monthly EMI Estimator
          </h3>
          <p className="text-xs text-[#535D70]">
            Estimate your monthly payments with competitive Indian home loan rates
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Sliders Input (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Property Price */}
          <div>
            <div className="flex justify-between items-center text-xs font-semibold mb-2">
              <span className="text-[#535D70]">Property Cost</span>
              <span className="text-[#0E1E2E] font-bold text-sm">
                ₹{(propertyPrice / 100000).toFixed(1)} Lakhs
              </span>
            </div>
            <input
              type="range"
              min={1500000}
              max={25000000}
              step={100000}
              value={propertyPrice}
              onChange={(e) => setPropertyPrice(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#0E1E2E]"
            />
            <div className="flex justify-between text-[10px] text-gray-400 mt-1">
              <span>₹15 Lakhs</span>
              <span>₹2.5 Cr</span>
            </div>
          </div>

          {/* Down Payment % */}
          <div>
            <div className="flex justify-between items-center text-xs font-semibold mb-2">
              <span className="text-[#535D70]">
                Down Payment ({downPaymentPercent}%)
              </span>
              <span className="text-[#0E1E2E] font-bold text-sm">
                ₹{(downPaymentAmount / 100000).toFixed(2)} Lakhs
              </span>
            </div>
            <input
              type="range"
              min={10}
              max={50}
              step={5}
              value={downPaymentPercent}
              onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#0E1E2E]"
            />
            <div className="flex justify-between text-[10px] text-gray-400 mt-1">
              <span>10% (Min)</span>
              <span>50%</span>
            </div>
          </div>

          {/* Interest Rate */}
          <div>
            <div className="flex justify-between items-center text-xs font-semibold mb-2">
              <span className="text-[#535D70]">Interest Rate (% p.a.)</span>
              <span className="text-[#0E1E2E] font-bold text-sm">
                {interestRate}%
              </span>
            </div>
            <input
              type="range"
              min={7.5}
              max={12.0}
              step={0.1}
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#0E1E2E]"
            />
            <div className="flex justify-between text-[10px] text-gray-400 mt-1">
              <span>7.5% (Prime)</span>
              <span>12.0%</span>
            </div>
          </div>

          {/* Tenure in Years */}
          <div>
            <div className="flex justify-between items-center text-xs font-semibold mb-2">
              <span className="text-[#535D70]">Loan Tenure</span>
              <span className="text-[#0E1E2E] font-bold text-sm">
                {tenureYears} Years ({totalMonths} Months)
              </span>
            </div>
            <input
              type="range"
              min={5}
              max={30}
              step={1}
              value={tenureYears}
              onChange={(e) => setTenureYears(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#0E1E2E]"
            />
            <div className="flex justify-between text-[10px] text-gray-400 mt-1">
              <span>5 Years</span>
              <span>30 Years</span>
            </div>
          </div>
        </div>

        {/* Output Card (5 cols) */}
        <div className="lg:col-span-5 bg-[#FAF9F5] p-6 rounded-2xl border border-gray-200/90 text-center flex flex-col justify-between">
          <div>
            <span className="text-xs uppercase font-bold tracking-wider text-[#535D70]">
              Estimated Monthly EMI
            </span>
            <div className="font-serif font-extrabold text-3xl sm:text-4xl text-[#0E1E2E] my-3">
              ₹{emi.toLocaleString("en-IN")}
              <span className="text-xs font-normal text-gray-500">/month</span>
            </div>

            {/* Split bar */}
            <div className="w-full bg-gray-200 h-3 rounded-full overflow-hidden flex my-4">
              <div
                style={{ width: `${principalPercent}%` }}
                className="bg-[#0E1E2E] h-full"
                title={`Principal: ${principalPercent}%`}
              />
              <div
                style={{ width: `${interestPercent}%` }}
                className="bg-[#C09028] h-full"
                title={`Interest: ${interestPercent}%`}
              />
            </div>

            {/* Breakdown details */}
            <div className="space-y-2 text-xs pt-2 text-left">
              <div className="flex justify-between items-center py-1 border-b border-gray-200/60">
                <span className="flex items-center gap-1.5 text-gray-600">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#0E1E2E]" />
                  Loan Principal:
                </span>
                <span className="font-bold text-gray-900">
                  ₹{(loanAmount / 100000).toFixed(2)} Lakhs
                </span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-gray-200/60">
                <span className="flex items-center gap-1.5 text-gray-600">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#C09028]" />
                  Total Interest:
                </span>
                <span className="font-bold text-gray-900">
                  ₹{(totalInterest / 100000).toFixed(2)} Lakhs
                </span>
              </div>
              <div className="flex justify-between items-center py-1">
                <span className="text-gray-600">Total Amount Payable:</span>
                <span className="font-bold text-[#0E1E2E]">
                  ₹{(totalPayment / 100000).toFixed(2)} Lakhs
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-gray-200/70">
            <p className="text-[11px] text-gray-500 flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              Pre-approved tie-ups with SBI, HDFC Bank & ICICI
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
