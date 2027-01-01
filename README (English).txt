Control Room - NOC, SOC and PT learning app

This is the browser version. There are also dedicated apps for Windows, Mac and Android on the app's site:
https://roythed.github.io/control-room/#get
The full guide with pictures: "Control Room - Guide.pdf"

Start learning now, without a server
  1. Extract the whole ZIP to a permanent folder, for example inside Documents. Do not open it from inside the ZIP.
  2. Open the "Control Room" folder and open index.html in Chrome or Edge.
  3. On the Account screen choose "On this device", and set a user name and a password of at least 12 characters.
  4. Press "Connect the app folder" and choose the "Control Room" folder.
     The browser asks whether to allow editing files in the folder. Approve.
  From now on your progress is saved, encrypted, in data/progress.css.
  Local storage has no password reset. Without the password the progress cannot be recovered.

Moving to another computer (Windows or Mac)
  1. Install a clean copy from the site on the new computer, and replace its data folder with yours.
     Move only data, so that nobody can change the software on the way.
  2. Open index.html in Chrome or Edge and sign in with the same user name and password.
  3. On the Account screen connect the folder on the new computer, once.
  Safari and Firefox work for learning, but they do not save to a folder. There, move your progress with a file.

Updating to a new version
  1. In the app: Account, the update screen, and press "Check for an update".
  2. If there is a new version, download it, let the app verify the signature, and install.
  Your progress (data) and settings (config.js) do not change.
  No internet on this computer: on another device download https://roythed.github.io/control-room/downloads/update.json
  and choose it on the update screen, under the option to update from a file.
  The app installs only an update signed with the creator's key.

Android phone
  Install the APK from the site. It works without a browser and without a server.

iPhone and iPad
  1. In Safari open https://roythed.github.io/control-room/
  2. Press the Share button, then Add to Home Screen.
  3. Open it from the icon, and only then create a profile.

Security
  The file in the data folder is encrypted (AES-256, with a key derived from the password in 600,000 rounds), and any change to it is detected.
  On the Account screen you can add an "extra key", a random code without which the file does not open.
  Without a profile, progress is kept unencrypted in the browser. With a server, whoever manages the server can see it.

--------------------------------------------------------------
Optional: saving to a server, with email, password and two-step verification

Step 1 - The user server
  1. Open an account at supabase.com and turn on two-step verification for it too.
  2. Create a new project and choose a region in Europe.
  3. Open SQL Editor, paste the whole content of server/supabase.sql and press Run.

Step 2 - Connecting the app
  In the dedicated app: Account, on a server, and paste the two values there. You can skip step 3.
  In the browser version: in config.js paste the project address and the publishable key.
  Never paste a secret or service_role key.

Step 3 - Putting it on the internet
  1. Make a copy of the "Control Room" folder, and delete the data folder from the copy.
  2. In Cloudflare, Workers & Pages, create a Pages app by uploading files and drag the copy in.
  3. In Supabase, Authentication, URL Configuration, enter the address you received
     in both Site URL and Redirect URLs, with a slash at the end.
  To update: upload the updated folder again. Every device updates the next time it opens.

Step 4 - Security and email
  1. Keep email confirmation on, and set a minimum password length of 12.
  2. Check that TOTP verification is on.
  3. The built-in email service sends only to members of the project team, up to 2 emails an hour.
     For others to sign up, connect your own email service under SMTP Settings.
  4. If only you use it: after you sign up, turn off new sign-ups.

Step 5 - Installing the browser version as an app
  Android    Chrome, the three-dot menu, Add to Home screen or Install.
  Windows    Edge or Chrome, the install icon in the address bar.
  Mac        Safari, File, Add to Dock. In Chrome: the install icon in the address bar.

To move progress from the computer to the server: download a progress file on the Account screen,
open it on the site with the same user name and password, and then move to saving on the server.

Lost the phone with the codes? Sign in with the backup device you added on the Account screen.
Without a backup: delete the user's verification factor in Supabase, and set it up again.

On the free plan, a project with no activity for a week may be paused.
Resume it from the dashboard.
