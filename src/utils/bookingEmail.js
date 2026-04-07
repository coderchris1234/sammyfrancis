const EMAIL = 'francisugonna343@gmail.com';
const SUBJECT = 'Booking Inquiry - Sammy Francis';
const BODY = `Hi Sammy,

I'd like to book you for a shoot/collaboration.

Project details:
- Type of work: 
- Date/Timeline: 
- Location: 
- Budget: 

Looking forward to hearing from you.`;

export const BOOKING_HREF = `mailto:${EMAIL}?subject=${encodeURIComponent(SUBJECT)}&body=${encodeURIComponent(BODY)}`;
