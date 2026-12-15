import React from "react"
import Reveal from "./reveal"
import { PROOF_STATS } from "../config/metrics"

// Rotating token colors so adjacent stats stay distinguishable at a
// glance without inventing a palette beyond the design tokens.
const VALUE_CLASS_NAMES = ["text-accent-hover", "text-success", "text-info"]

// Scannable proof band between the hero and Experience; rendering from
// the shared metrics source keeps every value identical to the bullets.
export default function ProofStrip() {
  return (
    <div className="mx-auto w-full max-w-[75rem] px-3">
      <Reveal>
        <div className="rounded-theme bg-surface-raised px-6 py-8 sm:px-8">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
            {PROOF_STATS.map((stat, index) => (
              <div key={stat.id} className="flex min-w-0 flex-col-reverse">
                <dt className="mt-2 text-sm text-text">{stat.label}</dt>
                <dd
                  className={`font-display text-3xl font-bold sm:text-4xl ${
                    VALUE_CLASS_NAMES[index % VALUE_CLASS_NAMES.length]
                  }`}
                >
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>
    </div>
  )
}
