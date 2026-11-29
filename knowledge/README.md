# NirmanSathi Verified Knowledge Base

This folder contains verified primary building regulations and model codes used by the deterministic rule engine.

## Structure
- `source_registry.json`: Catalog of all recognized statutory and model building codes with metadata.
- `rule_catalog.json`: Structured index of active compliance checks and statutory thresholds.
- `sources/`:
  - `kmc/`: Kolkata Municipal Corporation Building Rules, 2009.
  - `nbc/`: National Building Code of India 2016 (SP 7).
  - `ens/`: Eco-Niwas Samhita 2021 (Energy Conservation Building Code for Residential Buildings).

## Governance Rule
All rule checks must cite verified clauses from this folder. If an applicable bylaw or threshold cannot be verified from these documents, the engine must return:
*"Insufficient regulatory information – Ask your municipality or qualified engineer."*
Never invent a limit or clause number.
