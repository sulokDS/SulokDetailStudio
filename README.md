# Publish SULOK Detail Studio on GitHub Pages

## 1. Extract the website

Extract **sulok-github-ready.zip**. Upload its contents, not the ZIP itself. Keep the `assets` folder intact.

## 2. Upload to GitHub

1. Sign in to [GitHub](https://github.com/) and create a **public** repository named `sulok-detail-studio` (or choose your own name).
2. Open the repository and choose **Add file → Upload files**.
3. Drag the extracted files and the `assets` folder into the upload area. Commit the changes to `main`.
4. Confirm that `index.html` is directly in the repository root, alongside `style.css`, `app.js`, `thank-you.html`, and `assets`. Do not put everything inside an extra folder.

## 3. Enable the website

In the repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select **main** and **/(root)**, then **Save**. Wait for the Pages deployment to finish and open the website URL shown there. A project site normally uses `https://YOUR-USERNAME.github.io/sulok-detail-studio/`.

See [GitHub's publishing-source instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## 4. Test email bookings on the live URL

GitHub Pages hosts the website; **FormSubmit** delivers booking requests to **sulokdetailstudio@gmail.com**. No Gmail password or API key is needed in the repository.

1. Open the actual HTTPS GitHub Pages URL, not a local HTML file.
2. Choose a service. Enter your own email and a name such as **TEST ONLY — ignore this booking**, a motorcycle value of **TEST**, and a valid future date.
3. Submit and complete FormSubmit's security check if shown.
4. If an activation email arrives, click **Activate Form** in Gmail, then submit a new test from the live website. Activation for the earlier preview does not establish that the new GitHub URL works.
5. Confirm the booking notification reaches the studio inbox (check Spam), with the name, motorcycle, email, service, date and time. Confirm the browser returns to the SULOK thank-you page and that **Back to the website** works.
6. Reply to the test notification and check that the reply is addressed to the customer email you entered.

An activation email was received during preparation. **A booking notification from the final GitHub URL has not yet been verified**, since that URL is not published. A form submission is a request, not an automatically confirmed appointment. The studio must reply to confirm availability and price.

FormSubmit reference: [form setup, activation and redirect options](https://formsubmit.co/).

## Links and content

- Facebook: https://www.facebook.com/sulokdetailstudio/ — Facebook may require visitors to log in.
- Google Maps: https://www.google.com/maps/search/?api=1&query=17.10627778%2C121.85683333
- Pin: **17°06′22.6″N 121°51′24.6″E**.
- Services appear as Maintenance Wash (from ₱140), Ultrasonic CVT Cleaning (₱350 all-in), then Precision Deep Detail (from ₱450). The ₱140 and ₱450 prices vary by motorcycle size.
- Coming-soon services are not booking options.

## What was checked before packaging

- Mobile menu opens and closes after choosing a section.
- Booking service links update the service and price explanation; CVT displays ₱350 all-in.
- Empty required fields and past dates are blocked by browser validation.
- No page-wide horizontal overflow at tested widths of 320, 390, 768 and 1440 pixels.
- Phone booking fields use a single column; images are compressed for faster downloads.
- Map coordinates match the supplied pin; Facebook links use the supplied page address.
- The thank-you return links use relative paths for GitHub project repositories.
- Email provider requested activation during the latest test; the owner confirmed receipt of that activation email. Final live submission, CAPTCHA, inbox delivery and redirect must be tested after publishing.

## Future edits

Edit text, prices, links and form fields in `index.html`; update the corresponding service values and price display logic in `app.js` if changing prices. Edit appearance in `style.css`. Replace photos in `assets` while retaining filenames, or update their references. Commit changes to the publishing branch to update the site.

This is a static site with no booking database, availability calendar or automatic slot reservation. Customer details pass through FormSubmit. Fonts load from Google Fonts. The package contains no private account credentials or hosting configuration.
