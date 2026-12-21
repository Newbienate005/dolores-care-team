# Dolores Josiah and trusted caregivers: shared site (for comparison)

A second version of Dolores's home care site, built so she can compare it with her solo site (https://newbienate005.github.io/dolores-care/). The look is the same on purpose: only the structure changes.

What is different from the solo site:
- Header and headline speak for Dolores and caregivers she trusts ("we" in place of "I").
- New "How it works" section: message Dolores, she suggests a caregiver, the family agrees terms and pays that caregiver directly.
- New "Meet the caregivers" section: Dolores's card (marked First contact) plus profile cards for her friends. Each friend's button opens a WhatsApp message to Dolores, not to the friend, so every request reaches her first.
- Contact form adds a caregiver choice and a tick box: "If Dolores is booked, she may share my name, number and area with a caregiver listed on this page." The WhatsApp message says whether the family ticked it.
- FAQ adds: who will come, who do I pay, what if my caregiver is sick.
- No logins, bookings or payments.

Plain HTML, CSS and a small script, no build step. Same files as the solo site: `index.html`, `styles.css` (solo styles plus a "Shared site additions" block at the end), `script.js`, `favicon.svg`, `photos/`.

## Sample profiles
"Wanjiru" and "Akinyi" are SAMPLE profiles with made-up first names, not real people (Nathan's ask, Dec 21). Each card has a yellow "Sample profile, not a real caregiver" tag, bracketed fields, and a simple drawing in place of a photo (`photos/sample-wanjiru.svg`, `photos/sample-akinyi.svg`). Nathan asked for stock photos; Unsplash and Pexels can't be reached from the build environment, so the drawings stand in until he allows those sites or sends photos. Any stock photo used later must be free to use (Unsplash or Pexels licence) and credited here. Copy one card per real caregiver. Before this version goes public, every sample card is replaced with a real, vetted caregiver or removed, because families would take it as a real person.

## Before a caregiver's real profile goes up
Every friend listed carries Dolores's name, so each one needs all of these first:
1. **Certificate:** Dolores sees the original nursing assistant certificate. The card shows the school exactly as the certificate states it, with no accreditation claim unless the certificate shows it.
2. **First aid or CPR:** a current card, with the expiry month for the profile.
3. **Two references:** from past families or employers, which Dolores calls herself.
4. **Worked beside her:** at least one shift together, so she has seen how they care.
5. **Written consent:** the friend agrees in writing (a signed note or a WhatsApp message they send) to their photo, name, areas and other details going on the site, and knows they can ask to be removed at any time.
6. **Title rule:** they agree never to call themselves a nurse, on the site or with families (Nurses and Midwives Act, section 19). "Certified Nursing Assistant" or "caregiver" only.
7. **Payment and terms:** they understand that families agree terms with them and pay them directly. If Dolores ever takes a referral fee, she starts acting as an agency, which is a bigger step.
8. **Family details:** they only receive a family's details when the family ticked the sharing box or said yes to Dolores.

## Before launch
1. Fill or remove every highlighted placeholder (search for `class="todo"`), the same list as the solo site plus each caregiver's card.
2. Remove the sample cards for any friend who isn't ready.
3. Remove `<meta name="robots" content="noindex">` from `index.html`.
4. Read the page once more for the word "nurse": it may only appear where it says we are not nurses.

## Hosting
- Repo: `Newbienate005/dolores-care-team`, PRIVATE (created Dec 21 at Nathan's yes).
- Dec 21: Nathan chose to put it on Pages so Dolores can view it. A yellow "Draft for review" banner at the top says the caregiver profiles are samples; noindex stays. Remove the banner only when every sample card is a real, vetted caregiver.
- When ready: make the repo public, then Settings > Pages > Deploy from a branch, `main`, `/ (root)`. Address: https://newbienate005.github.io/dolores-care-team/. `.nojekyll` is included.
