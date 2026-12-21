"use client";

import { useState } from "react";

const routes = [
  { name: "Small model", cost: 300 },
  { name: "Mid-size model", cost: 650 },
  { name: "Large model", cost: 1000 },
];

export function RoutingDemo() {
  const [budget, setBudget] = useState(700);
  const selected = routes.filter(({ cost }) => cost <= budget).at(-1);

  return (
    <div className="routing-demo">
      <h3>Try a token budget</h3>
      <p>This example chooses the largest model that fits one request’s budget. The costs are illustrative.</p>
      <label>
        <span>Available tokens <output>{budget.toLocaleString("en")}</output></span>
        <input type="range" min="300" max="1200" step="50" value={budget} onChange={(event) => setBudget(event.currentTarget.valueAsNumber)} />
      </label>
      <ul aria-label="Example routes">
        {routes.map(({ name, cost }) => (
          <li key={name} data-selected={cost === selected?.cost} data-affordable={cost <= budget}>
            <span>{name}</span> <span>{cost} tokens</span>
          </li>
        ))}
      </ul>
      <p className="routing-result" aria-live="polite">Selected route: {selected?.name}</p>
    </div>
  );
}
