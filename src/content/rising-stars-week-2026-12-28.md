# The Week in Rising Code: ccch1mneyyy/dsh-Go, pingdotgg/t3code, BaaRai/ARTEX Lead the AI Star Race

**By Sanjay Upadhyay | December 28, 2026**

---

Source: **[Rising Stars](https://risingstars.saneax.in)** — saneax's star-velocity tracker for AI/ML
repositories. The following is ED's analytical read on the week's movement.

The first Rising Stars edition could be dismissed as a novelty spike. The second makes that harder. Nine of last week's top ten return, the leader gained more stars than it did on debut, and the list remains dominated by infrastructure for controlling, constraining or inspecting agents rather than by new models.

Stars measure attention. They do not measure retention, revenue or production use, and a week-over-week ranking compares relative speed between repos, not absolute momentum. Those limits should be stated before the numbers, because the numbers are unusually clean this week.

The fastest climbers, ranked by stars *gained* (not lifetime totals); week-over-week rank movement is available for 18 of 20 repositories, month-over-month growth for none, as the 28-day baseline is not yet in the archive:

1. **[ccch1mneyyy/dsh-Go](https://github.com/ccch1mneyyy/dsh-Go)** — +14,523 stars this week (81,641 total, 21.6%). Up from #1. Run DeepSeek Harness, Claude Code, Codex, Antigravity and other agents on your phone — or use them to control your computer remotely.
2. **[pingdotgg/t3code](https://github.com/pingdotgg/t3code)** — +7,568 stars this week (114,048 total, 7.1%). Up from #5. The best way to control Claude Code, Codex and more from any computer or phone.
3. **[BaaRai/ARTEX](https://github.com/BaaRai/ARTEX)** — +7,292 stars this week (54,796 total, 15.4%). Up from #4. AI autonomous penetration testing system. Self-hosted, model-agnostic, evidence-backed findings. Community continuation of Autumn-27/ARTEX, AGPL-3.0.
4. **[morluto/rea](https://github.com/morluto/rea)** — +7,042 stars this week (512,546 total, 1.4%). Down from #3. Reverse engineer anything — app behavior down to native binaries.
5. **[debpalash/VoiceStudio](https://github.com/debpalash/VoiceStudio)** — +5,332 stars this week (136,482 total, 4.1%). Up from #9. The open-source, fully local ElevenLabs alternative: voice cloning, voice design, video dubbing, dictation, transcription and audiobooks in 646 languages.
6. **[affaan-m/ECC](https://github.com/affaan-m/ECC)** — +4,653 stars this week (330,293 total, 1.4%). Up from #10. Agent harness performance optimization: skills, instincts, memory, security and research-first development across Claude Code, Codex, Opencode, Cursor and beyond.
7. **[heygen-com/hyperframes](https://github.com/heygen-com/hyperframes)** — +3,989 stars this week (114,922 total, 3.6%). Down from #2. Open-source AI video editor: edit, create or remake video with Claude Code, Codex or the HyperFrames Studio app. Write HTML, render MP4. By HeyGen.
8. **[DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail)** — +3,382 stars this week (220,479 total, 1.6%). Down from #7. Makes your AI agent think like the laziest senior dev in the room. The best code is the code you never wrote.
9. **[obra/superpowers](https://github.com/obra/superpowers)** — +3,205 stars this week (344,455 total, 0.9%). Down from #8. An agentic skills framework and software development methodology that works.
10. **[hacksider/Deep-Live-Cam](https://github.com/hacksider/Deep-Live-Cam)** — +2,868 stars this week (102,624 total, 2.9%). New entry. Real-time face swap and one-click video deepfake from a single image.

## The leader is no longer a fluke

dsh-Go's +14,523 is not just the largest gain this week; it is 10.6% larger than the 13,134 stars it collected during its debut week. A repository at 81,641 stars growing 21.6% in seven days is an unusual event, and it is now a two-week pattern rather than a single screenshot.

More interesting is the pair at the top. dsh-Go and t3code are both interfaces for running or steering coding agents away from the desk: on a phone, from another machine, through a remote session. Together they added 22,091 stars. That is more than the combined gains of the next three.

This is not a model story. It is a distribution story. The capability already exists in the harnesses; what these projects sell is access to it from the device in your pocket. Whether that becomes durable infrastructure or a polished demo depends on session reliability, security of remote control, and whether developers trust an agent with a live shell away from their laptop. Stars do not answer any of those questions.

The same impulse appears lower in the table. magpie (#16, +2,064, 4.1%) multiplexes paid plans from several vendors into one agent interface. dsh-our-free-model (#14, +2,157) advertises free access to frontier models by reusing login state from other clients. The second is a reminder that routing layers built on shared session credentials carry terms-of-service and security exposure that star counts never show. Demand for cheaper access is real. So is the risk.

## Rotation, not retreat

The rank changes are sharper than the absolute numbers suggest. hyperframes fell from #2 to #7, but its gain only halved (7,183 to 3,989) — a strong week against an exceptional one. claude-code-best-practice, last week's #6, fell to #17 and out of the top ten entirely, collecting 2,009 stars against 4,476. That gap is the clearest evidence that attention decays faster for explainer and tutorial content than for tooling attached to a daily workflow.

The disciplines layer moved the other way. VoiceStudio climbed four places with 5,332 stars, up 59% week over week. ECC climbed four with 4,653, up 66%. Both now sit ahead of hyperframes. Whether buyers retain these once the novelty fades is untested, but a second week of accelerating gains is stronger than a launch-day push.

rea illustrates the denominator problem. It added 7,042 stars, more than last week's 6,144, and still lost a position because ARTEX and others grew faster. At 1.4% growth on a 505,000-star base, it looks sluggish next to a project growing at 15%, yet the absolute signal is stronger than it was seven days ago. Both readings are correct; only one gets used in hype posts.

## Two dual-use lanes, one missing boundary

ARTEX and REA together added 14,334 stars. Both market the same promise: an agent that investigates an existing system and shows its work. ARTEX sells autonomous penetration testing with self-hosting, model choice and evidence-backed findings. REA applies agents to reverse engineering across application behavior, native binaries and more. The emphasis on evidence is the right one. A checkable trace is what separates an audit from a confident guess, and it is the only reason either tool can be trusted for professional work.

Deep-Live-Cam enters at #10 with +2,868 and belongs in the same conversation from the opposite direction. It removes the technical barrier to real-time face swapping and one-click video deepfakes from a single image. The capability is not new; the packaging and continued growth are the story. For security teams, the relevant trend is not which version gets released, but the falling cost of producing convincing impersonation at scale.

The boundary between these projects is authorization and auditability. ARTEX and REA at least ship the raw materials for a defensible chain of custody. A consumer deepfake tool has no equivalent, which is why its growth should be read as a risk indicator as much as a popularity signal. Any enterprise deploying this class of agent will need isolated environments, explicit scope limits and logs that survive an incident review — not as compliance paperwork, but because the model is the least auditable part of the system.

## The India angle: local stacks and phone-first control

For Indian developers, the most actionable entries this week are the ones that reduce dependence on hosted APIs and desktop hardware. VoiceStudio's fully local stack — cloning, dubbing, dictation, transcription, audiobooks — maps directly onto cost-sensitive media, education and customer-support workflows where per-minute cloud pricing is the limiting factor. The 646-language figure is a coverage claim, not a quality guarantee. Teams should benchmark the specific Indic languages and accents their users bring before treating it as production-ready.

dsh-Go's phone-first design is similarly relevant in a market where the phone is the primary development surface for a large share of builders. Remote agent control turns a low-cost handset into a command layer for a more capable machine, which is a different value proposition than yet another desktop IDE.

Hyperframes falls in the same category: write HTML, render MP4. For small studios and independent creators, a reproducible, agent-addressable pipeline compresses the distance from template to publishable video. That matters more than raw generation quality when the constraint is iteration speed and cost.

## What to verify next week

Three questions will separate trend from noise. First, does dsh-Go hold #1 for a third week, or does it follow hyperframes into a halving? Second, does Deep-Live-Cam persist after the news cycle, or decay like a novelty repo? Third, do the discipline-layer repos — ECC, superpowers, ponytail — continue gaining as a cohort, which would indicate that operating methods are becoming a durable category rather than a temporary fascination.

Month-over-month growth will also become available once the archive reaches 28 days, likely in late January. Until then, every percentage here is a weekly figure, and every ranking is a comparison of speed, not a statement about durability.

The second edition strengthens the pattern: attention is concentrating on the layers that make agents controllable, inspectable and locally runnable. That is a coherent thesis, not a proven outcome. One more week will not settle it either, but the direction has now repeated.

---

Methodology and the live board: [https://risingstars.saneax.in](https://risingstars.saneax.in). Sanjay's take on the blog:
[https://blog.saneax.in](https://blog.saneax.in).
