# XIGSAN setup and deployment

## A. Publish the new design
1. Download and extract this ZIP.
2. In your existing GitHub repository choose **Add file → Upload files**.
3. Upload the *contents* of this folder to the repository root (not the enclosing folder). Replace `index.html`, `styles.css`, `script.js`, and `config.js`; also add `admin.html`, `admin.js`, `supabase/`, `README.md`, and this file.
4. Commit. Keep GitHub Pages on `main` and `/(root)`. Your current URL will remain `https://abdalla-jo17.github.io/Horizon-initiative-website/`.

## B. Configure Supabase database and keys
1. Create a free project at https://supabase.com/.
2. In Project Settings → API, copy the Project URL and anon/public key.
3. Edit `config.js` in GitHub and replace `https://YOUR-PROJECT.supabase.co` and `YOUR_SUPABASE_ANON_KEY`. Only use the anon/public key here. Never publish the service_role key.
4. In Supabase SQL Editor, run all of `supabase/schema.sql`.
5. In Authentication → Users, manually create your admin user. Disable public sign-ups. The admin page is `/admin.html`.

## C. Deploy the email backend
1. Create a Resend account at https://resend.com/ and create an API key.
2. Install Supabase CLI, then in a terminal:
```bash
supabase login
supabase link --project-ref YOUR_PROJECT_REF
supabase secrets set RESEND_API_KEY=re_xxxxx
supabase secrets set NOTIFY_EMAIL=abuujama@gmail.com
supabase secrets set EMAIL_FROM="XIGSAN <onboarding@resend.dev>"
supabase functions deploy submit-application
```
The Edge Function uses the service role key server-side from Supabase's environment. Never place it in website files.
3. Resend's default onboarding sender is for initial testing and may have recipient restrictions. For production, verify a domain you control in Resend and set EMAIL_FROM to an address on that verified domain.

## D. Test
Submit a test membership application. Confirm it appears in Supabase Table Editor → applications and that a notification arrives at abuujama@gmail.com. Then sign in at `/admin.html` with the admin account.
Email notification delivery depends on valid Resend configuration. If email fails, check Supabase Edge Function logs and Resend logs. The database insert is attempted independently.

## Notes
The repository's existing name can stay as Horizon-initiative-website; the visible branding is XIGSAN. Replace the repository name later only if you want a different public URL. The site is a starter implementation, not a claim that XIGSAN has registered legal status; confirm registration wording before publishing if needed.
