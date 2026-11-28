# Sushil Consulting — Reproducible Data Pipelines

All demonstration analytics are produced offline by reproducible Python pipelines and written as compact pre-aggregated JSON payloads under `assets/data/`. Raw downloaded files live inside gitignored `data/raw/` and are never committed or shipped to browsers.

## Running Demonstration 1 (DataCo E-commerce Intelligence — CC BY 4.0)

```powershell
# 1. Fetch verified CC BY 4.0 dataset into gitignored data/raw/
python pipelines/fetch_dataco.py

# 2. Clean, validate, compute order-grain & category cubes, and update registry
python pipelines/build_dataco_analytics.py

# 3. Verify mathematical reconciliation and PII removal
python -m unittest pipelines/test_dataco_pipeline.py
```

## Adding Demonstration 2 or 3

1. **Register governance first**: Add dataset source, DOI/URL, uploader, licence, commercial-use status, attribution string, and limitations in `data/registry/datasets.json` and `data/registry/<slug>.json`. Block publication if commercial-use or public display terms are unclear (example: Olist Kaggle dataset excluded under `CC BY-NC-SA 4.0`).
2. **Add an isolated Python builder**: Implement `pipelines/build_<slug>.py` to strip sensitive fields, validate nulls/duplicates, and output compact pre-aggregated JSON to `assets/data/<slug>.json`.
3. **Register the static experience route**: Add an entry in `src/data/experience.mjs`, create the lazy-loaded dashboard page via `src/pages/data-experience.mjs`, register the route in `scripts/build.mjs`, and run `npm run build`.
