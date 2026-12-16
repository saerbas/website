# Docs

Developer documentation for this site. Keep it short and current; delete what no longer applies.

- [`adr/`](adr/): Architecture Decision Records, one file per decision. Answers "why is it built this way?"
- [`features/`](features/): one file per user-facing feature. Answers "what does it do, where is the code, how is it tested?"

## When to write what

| Change                                                                      | Do this                                                                                    |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| New feature or page                                                         | Add `features/<name>.md` from the template                                                 |
| Change to an existing feature's behavior, files or tests                    | Update its feature doc in the same change                                                  |
| Choice between real alternatives that is hard to undo or affects many files | Add `adr/NNNN-<title>.md` from the template                                                |
| Reversing an earlier decision                                               | New ADR; set the old one to `Superseded by NNNN`. Never rewrite an accepted ADR's decision |
| Bug fix, copy change, styling tweak                                         | Nothing                                                                                    |
