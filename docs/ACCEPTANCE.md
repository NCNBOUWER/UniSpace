# Product release review

[Five-Trit candidate](../release/reference.ft5) · [Owner acceptance tracker](https://github.com/NCNBOUWER/UniSpace/issues/1)

| Role | Owner | Current scope |
| --- | --- | --- |
| Product, distribution and future Black Hole entry | UniSpace | Review only. No new public release or distribution terms approved. |
| Existing public S91 reference and runtime source | LightSpeed | Exact [upstream product manifest](https://github.com/achillesromer-coder/LightSpeed/blob/5f041fb7d687f3439acf6cce6ad6870ecba186d8/UniSpace/product.json). Reference only: no installed runtime or new distribution is implied. |
| Baseline and codec | CGX.AI | Verified offline dependency at `7afed7668764f9bd09edf360a1b9999fb6e30a14d34c910c77a785d209d59a86`; no product release or project licence granted here. |
| Applied workflow packages | CGX.CCC | Verified offline dependency at `1fc85b14964a315b9167b13c8c9db564cb6f4d1abc6dd4af1f531d5c0c92014d`; no product listings or release granted here. |

## Offline readback

Obtain the already published S91 reference through its owning repository. Keep the two trusted dependency checkouts at the commits above. With Node 24 and Git with SHA-256 and no-lazy-fetch support, run from this UniSpace checkout:

```sh
node --test test/*.test.mjs
node tools/verify-reference.mjs CGX_AI_CHECKOUT CGX_CCC_CHECKOUT CGX.cgx NEW_RECEIPT.ft5
```

This verifies exact dependency heads, the CCC-to-AI baseline pin, and source bytes. It never fetches, installs, runs a carrier, starts a host, or writes into an existing output. The resulting receipt is not a signature or release approval.

## Before a new distribution

- Admit a verified Black Hole entry artifact, with its own revision, digest, and review of what it opens or changes. Do not substitute a local reference without checking its identity and permissions.
- Verify a local source-to-view flow and any claimed mobile or peer path on the intended authorized devices, including readback and permission denial. A reference-byte test does not qualify these.
- Confirm redistribution rights and notices for the product and any bundled dependencies. Record owner-approved terms here only after review; contractual terms do not come from a checksum.
- Approve the exact release, audience, and download destinations separately. Keep private evidence and operational objects out of public packaging.

## Managed runtime acceptance

The product review does not create a second runtime. Use the existing authenticated LightSpeed connection on the intended host. A hosted view is not proof that the desktop is connected or can act.

For one authorized local source, record its revision and byte digest, the FileSpace readback, and the UniSpace view resolving to the same object. Qualify DataSpace separately with an independent receiving node and a denied out-of-scope read. Record the observed receiver revision and keep the prior local state available for rollback. Until those observations exist, the manifest is an offline reference record, not an operational acceptance receipt.
