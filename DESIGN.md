# Design system

<!-- THESIS: A portfolio as a high-end dark interface, not a generic centered hero. The object sets the atmosphere, the work is the proof, and contact is the final clear action. -->
<!-- OWN-WORLD: Black-first surfaces, cool blue instrument lights, a red saucer and violet beam, graphite structure, and white typography; Apple-style system typography leads navigation and skills. -->
<!-- STORY: A recruiter sees the role, understands the craft, scans real work, verifies experience, and reaches out without hunting for the next step. -->
<!-- FIRST VIEWPORT: A fixed minimal nav sits over a still black field; oversized two-line name type anchors the left, an interactive 3D UFO with a violet beam occupies the right, and work/contact actions sit below the introduction. -->
<!-- FORM: Editorial specimen / sequential inspection. The page moves from identity (with proof stats and a résumé download) to summary, experience, selected work, stack, education and one memorable hackathon highlight, then closes with a direct contact action. -->

## Tokens

- Black: `#050607`
- Graphite surface: `#0d1014`
- Electric blue: `#4d8dff`
- Saucer red: `#ff5b52`
- Beam violet: `#7664c5`
- White: `#f5f7fa`
- Display/type family: system UI / SF Pro fallback
- Metadata family: Geist Mono (self-hosted via @fontsource-variable)
- Tag / chip family: Geist, pill-shaped

## Composition

- Large section index and title on the left, content field on the right.
- A still black field and a sculptural 3D UFO create a focused visual anchor without motion noise; pointer movement tilts the object to reveal depth.
- Projects use a single editorial list with real destinations and no empty links.
- Mobile collapses each two-column rhythm into a readable vertical inspection path.

## Interaction

- One restrained reveal language for entering content.
- Links are explicit text actions with directional arrows.
- The résumé PDF (`public/Ghaith_Aroudaki_Resume.pdf`) is one click away from the nav, hero, contact and footer.
- Nav highlights the section currently in view.
- Project rows expose explicit Live and Code actions; private builds are labelled instead of linked.
- Email copy action provides immediate confirmation with a check state.
