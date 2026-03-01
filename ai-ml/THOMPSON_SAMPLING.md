# Thompson Sampling for Bid Optimization

## Overview

Optimus Pryme uses **Thompson Sampling**, a Bayesian multi-armed bandit approach, for intelligent bid optimization. Unlike rule-based systems, Thompson Sampling naturally balances **exploration** (testing new bid levels) and **exploitation** (using proven winners).

## How It Works

1. **Model each bid level** as a Beta distribution with parameters (α, β)
2. **Sample** from each distribution to get a "predicted conversion rate"
3. **Select** the bid level with the highest sampled value
4. **Update** the distribution based on the observed outcome (conversion or no conversion)

```
α = successes + 1 (prior)
β = failures + 1 (prior)
```

## Advantages Over Rule-Based Bidding

| Aspect | Rule-Based | Thompson Sampling |
|--------|-----------|-------------------|
| Exploration | Manual rules | Automatic |
| Adaptation | Slow, requires manual tuning | Continuous learning |
| Cold start | Poor performance | Handles uncertainty gracefully |
| Multi-objective | Hard to balance | Natural Bayesian trade-off |

## Implementation

The Thompson Sampling engine lives in `grok-admaster/server/app/services/bid_optimizer/` and integrates with the Autonomous Operator for 24/7 bid adjustment.

### Key Components

- **Prior initialization** — Conservative Beta(1,1) uniform prior
- **Posterior updates** — Real-time updates from Amazon conversion data
- **Decay factor** — Older observations decay to adapt to market changes
- **Guardrails** — Maximum bid caps and minimum ROAS thresholds

## References

- [Thompson Sampling Implementation](../releases/phases/PHASE_7_SUMMARY.md)
- [Advanced ML Models](ADVANCED_ML_MODELS.md)
- [ML Integrated Optimization](ML_INTEGRATED_OPTIMIZATION.md)
