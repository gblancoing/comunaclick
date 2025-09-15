'use server';
/**
 * @fileOverview A flow for booking appointments at a business.
 *
 * - bookAppointment - A function that handles the appointment booking process.
 * - AppointmentInput - The input type for the bookAppointment function.
 * - AppointmentOutput - The return type for the bookAppointment function.
 * - getAvailableSlots - A function to get available time slots.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Mock function to simulate sending an email
const sendConfirmationEmail = ai.defineTool(
  {
    name: 'sendConfirmationEmail',
    description: 'Sends a confirmation email for a booked appointment.',
    inputSchema: z.object({
      to: z.string().email().describe('The recipient\'s email address.'),
      subject: z.string().describe('The subject of the email.'),
      body: z.string().describe('The HTML body of the email.'),
    }),
    outputSchema: z.object({
      success: z.boolean(),
      message: z.string(),
    }),
  },
  async (input) => {
    console.log('--- SIMULATING EMAIL ---');
    console.log(`To: ${input.to}`);
    console.log(`Subject: ${input.subject}`);
    console.log('Body:', input.body);
    console.log('------------------------');
    // In a real app, you would integrate with an email service like SendGrid, Nodemailer, etc.
    return {
      success: true,
      message: `Simulated email sent to ${input.to}`,
    };
  }
);


export const AppointmentInputSchema = z.object({
  businessName: z.string().describe('The name of the business.'),
  service: z.string().describe('The service being booked.'),
  professional: z.string().describe('The professional the user wants to book with.'),
  date: z.string().describe('The desired date for the appointment (YYYY-MM-DD).'),
  time: z.string().describe('The desired time for the appointment (HH:mm).'),
  customer: z.object({
    name: z.string().describe('The customer\'s name.'),
    email: z.string().email().describe('The customer\'s email.'),
  }),
});
export type AppointmentInput = z.infer<typeof AppointmentInputSchema>;

export const AppointmentOutputSchema = z.object({
  success: z.boolean().describe('Whether the booking was successful.'),
  confirmationMessage: z.string().describe('A message confirming the booking details.'),
  bookingId: z.string().describe('The unique ID for the booking.'),
});
export type AppointmentOutput = z.infer<typeof AppointmentOutputSchema>;


const bookAppointmentPrompt = ai.definePrompt({
    name: 'bookAppointmentPrompt',
    input: {schema: AppointmentInputSchema},
    output: {schema: AppointmentOutputSchema},
    tools: [sendConfirmationEmail],
    prompt: `You are an appointment booking assistant for ComunaClick.
A user is booking an appointment. Your task is to confirm the booking and send a confirmation email.

Booking Details:
- Business: {{{businessName}}}
- Service: {{{service}}}
- Professional: {{{professional}}}
- Date: {{{date}}}
- Time: {{{time}}}
- Customer Name: {{{customer.name}}}
- Customer Email: {{{customer.email}}}

1.  **Confirm the booking:** Generate a unique booking ID (e.g., a random string of letters and numbers).
2.  **Generate a confirmation message:** Create a friendly message for the user confirming their appointment details.
3.  **Send a confirmation email:** Use the sendConfirmationEmail tool to send a detailed confirmation email to the customer. The email should be in HTML format and look professional. Include all booking details.

If the booking is processed successfully, set success to true.
`,
});


const bookAppointmentFlow = ai.defineFlow(
  {
    name: 'bookAppointmentFlow',
    inputSchema: AppointmentInputSchema,
    outputSchema: AppointmentOutputSchema,
  },
  async (input) => {
    const {output} = await bookAppointmentPrompt(input);
    return output!;
  }
);

export async function bookAppointment(input: AppointmentInput): Promise<AppointmentOutput> {
  return bookAppointmentFlow(input);
}


// MOCK FUNCTION to get available slots. In a real app this would check a database.
export async function getAvailableSlots(date: string, professional: string, service: string): Promise<string[]> {
  console.log(`Fetching slots for ${date}, ${professional}, ${service}`);
  
  // Simulate longer fetch
  await new Promise(resolve => setTimeout(resolve, 500));

  // Generate pseudo-random slots based on the date and professional
  const seed = date.split('-').join('') + professional;
  let rng = parseInt(seed, 10) % 1000;

  const slots = [];
  const openingHour = 10;
  const closingHour = 19;
  
  for (let hour = openingHour; hour < closingHour; hour++) {
    // Some "randomness" to the available slots
    rng = (rng * 16807) % 2147483647;
    if (rng % 3 !== 0) { // Skip some slots
      slots.push(`${hour.toString().padStart(2, '0')}:00`);
    }
    rng = (rng * 16807) % 2147483647;
    if (rng % 4 !== 0) {
      slots.push(`${hour.toString().padStart(2, '0')}:30`);
    }
  }

  return slots;
}
