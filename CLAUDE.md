# Ahmed AI Studio: portfolio website

Live address (the one clients get): https://ahmed-aistudio.gitlab.io
Control panel: https://ahmed-aistudio.gitlab.io/admin/ (signs in to this GitHub repository)

## How it is published
- This GitHub repository is the source. Push to `main`.
- GitLab project `ahmed-aistudio/ahmed-aistudio.gitlab.io` runs a pipeline that clones this repository and publishes it
  (`.gitlab-ci.yml`, `.gitlab/publish.sh`). A push here reaches the live address only when that pipeline runs
  (its schedule, or Build > Pipelines > New pipeline).
- github.io and workers.dev copies also update, but they do not open in Yemen without a VPN. Never send those to clients.

## How to change things
- Text and page structure: `.studio/strings.py` (Arabic and English) and `.studio/template.html`, then `python3 .studio/build.py`.
- Look and behaviour: `assets/style.css` and `assets/app.js`, edited directly, then run the build so the version number changes.
- Projects: `content/works.json`, intro: `content/hook.json`, contact: `content/settings.json`, panel fields: `admin/config.yml`.
- After adding pictures or films to `uploads/`: `python3 .studio/light.py` (makes the light phone copies and `content/small.json`).
- Run `git fetch` first: the owner also saves from the control panel.

## Rules
- Arabic and English always change together. Check phone (390 px) and laptop, light and dark, before pushing.
- Use only pictures the owner supplied for the project. Do not invent clients, reviews or numbers.
- Some work belongs to private people: show nothing that identifies them, and no contact details except the owner's.
- No tokens or passwords in this repository.
