# BloodScore Requirements Baseline

## Product intent
BloodScore is a human-supervised decision-support system for safer and faster emergency blood fulfillment. It recommends stock, donor sourcing, or hybrid fulfillment; authorized staff make final decisions.

## Mandatory safety constraints
- ABO compatibility alone is not sufficient for release or transfusion decisions.
- Only screened, released, non-quarantined, non-expired inventory may be recommended.
- Final issue and transfusion approval remain with qualified professionals.
- Donor eligibility policies must be verified and configurable.
- Every manual override requires a reason and audit record.
- Role-based access must protect donor and patient data.
- Stock reservations must be transactional to prevent duplicate allocation.
- Recommendations must be explainable and traceable.
- The system must communicate clearly when no safe, verified resource is available.

## Roles
- Administrator / blood-bank staff
- Donor
- Requester

## MVP success scenarios
- Sufficient suitable stock: recommend stock.
- No stock with eligible donors: recommend donor sourcing.
- Partial stock: recommend hybrid fulfillment.
- No safe resource: escalate.
- Expired or unreleased units and ineligible/unavailable donors: exclude.
- Overrides: retain reason and audit record.
- Competing requests: prevent duplicate reservations.
- Fulfillment: update status and timeline.
