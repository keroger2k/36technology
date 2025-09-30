# Formspree Setup Instructions

To enable the contact form, you need to set up a free Formspree account:

## Steps:

1. Go to https://formspree.io
2. Sign up for a free account
3. Create a new form
4. Copy your form endpoint (it will look like: `https://formspree.io/f/YOUR_FORM_ID`)
5. Open `src/pages/Contact.js`
6. Replace `YOUR_FORM_ID` on line 24 with your actual form ID

Example:
```javascript
const response = await fetch('https://formspree.io/f/xyzabc123', {
```

## Email Destination

The form submissions will be sent to the email address you registered with Formspree. You can configure this in your Formspree dashboard to send to kyle.rogers@gmail.com.

## Free Tier Limits

- 50 submissions per month
- Email notifications
- Spam filtering

If you need more submissions, consider upgrading to a paid plan or implementing a custom backend solution.