# Public beta release checklist

## Version and artifacts

- [ ] Product version is `0.9.0-beta` in package metadata, citation metadata, README files, changelog, manifest, and starter version files.
- [ ] Installer schema remains correctly identified as `1.1`.
- [ ] English and Hebrew starter kits are structurally equivalent.
- [ ] Release ZIP files are rebuilt from the final starter folders.
- [ ] SHA-256 checksums match the final ZIP files.

## Truthful public documentation

- [ ] README identifies the release as an external-validation beta.
- [ ] Creator-led field use is separated from independent external evidence.
- [ ] Beta guide, pilot guide, validation protocol, and known limitations are linked.
- [ ] English and Hebrew files are updated together.
- [ ] Creator name is consistently Shay Ukrop / שאי אוקרופ.

## License, brand, and contributions

- [ ] AGPL-3.0-only and CC BY-SA 4.0 scope is unchanged and clear.
- [ ] Name and brand policy has a version, effective date, official repository, and contact path.
- [ ] CLA remains clearly marked as inactive.
- [ ] CONTRIBUTING states that external contributions must not be merged until acceptance is active.

## Privacy and security

- [ ] Current tree, release archives, and Git history are scanned for credentials and private data.
- [ ] Commit metadata and GitHub Actions logs are reviewed for public exposure.
- [ ] Issue forms prohibit private project data.
- [ ] Private vulnerability reporting is enabled and tested immediately after the repository becomes public.

## Repository controls

- [ ] Issues are enabled.
- [ ] Discussions are enabled.
- [ ] `CODEOWNERS` assigns the repository to `@shayuk`.
- [ ] `main` requires pull requests and the `validate` status check.
- [ ] Force pushes and branch deletion are blocked.

## Validation and publication

- [ ] `npm run check` passes locally.
- [ ] GitHub Actions passes on the release pull request.
- [ ] Installation from each final ZIP passes readback.
- [ ] Fresh-chat intake is checked in English and Hebrew.
- [ ] Repository visibility is changed to public only after all pre-public checks pass.
- [ ] Tag `v0.9.0-beta` and the External Validation Release are created.
- [ ] Public links, downloads, citation display, licenses, Issues, Discussions, and security reporting are verified while signed out.

