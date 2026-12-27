import React, { useState } from 'react';
import { Check, CreditCard } from 'lucide-react';

const plans = [
  { name: 'Free', monthly: 0, yearly: 0, description: 'Your everyday study essentials.', features: ['NCERT reading and Hindi lectures', 'Chapter quizzes and quiz history', 'Notes, calendar and study streak'] },
  { name: 'Plus', monthly: 79, yearly: 799, description: 'More support for consistent practice.', features: ['Everything in Free', 'Planned: limited Socratic AI access', 'Planned: advanced performance insights', 'Planned: personalised revision plans'] },
  { name: 'Pro', monthly: 149, yearly: 1699, description: 'Extra guidance for focused preparation.', features: ['All Plus study features', 'Planned: unlimited Socratic AI access', 'Planned: personalised practice recommendations'] },
];

export default function Subscription() {
  const [yearly, setYearly] = useState(false);
  return <section className="cp-tab-content-card cp-subscription" aria-labelledby="subscription-title">
    <div className="cp-subscription-heading">
      <div><h2 id="subscription-title">A plan for your learning journey</h2><p>Start free. Explore affordable upgrades as Gnosis grows.</p></div>
      <div className="cp-billing-toggle" role="group" aria-label="Billing period">
        <button type="button" aria-pressed={!yearly} onClick={() => setYearly(false)}>Monthly</button>
        <button type="button" aria-pressed={yearly} onClick={() => setYearly(true)}>Yearly</button>
      </div>
    </div>
    <div className="cp-plan-grid">
      {plans.map(plan => <article className="cp-plan" key={plan.name}>
        <span className="cp-plan-badge">{plan.monthly ? 'Coming soon' : 'Available now'}</span>
        <h3>{plan.name}</h3><p>{plan.description}</p>
        <div className="cp-plan-price">₹{(yearly ? plan.yearly : plan.monthly).toLocaleString('en-IN')}<span> / {yearly ? 'year' : 'month'}</span></div>
        <p>{plan.monthly ? (yearly ? `₹${(plan.yearly / 12).toFixed(2)}/month equivalent · billed yearly at launch` : 'Billed monthly at launch') : 'Free forever · no payment needed'}</p>
        <ul>{plan.features.map(feature => <li key={feature}><Check size={16} aria-hidden="true"/>{feature}</li>)}</ul>
        <button type="button" disabled>{plan.monthly ? 'Paid subscriptions coming soon' : 'Included for everyone'}</button>
      </article>)}
    </div>
    <p className="cp-plan-notice"><CreditCard size={18} aria-hidden="true"/> Paid checkout is not available yet. Premium features are planned; all existing study tools remain available without a subscription.</p>
  </section>;
}
