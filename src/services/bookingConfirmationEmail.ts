interface BookingEmailInput {
  serviceName: string;
  duration: number;
  price: string;
  clinician: string;
  date: string;
  time: string;
  firstName: string;
  lastName: string;
  email: string;
  notes: string;
}

interface EmailJsResponse {
  message?: string;
}

const emailJsEndpoint = 'https://api.emailjs.com/api/v1.0/email/send';

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };
    return entities[character];
  });
}

function preparationTip(serviceName: string) {
  if (serviceName.includes('Facial')) {
    return 'Please arrive with clean skin if possible, and avoid introducing new active skincare products on the day of your facial.';
  }
  if (serviceName.includes('Wrap')) {
    return 'Stay hydrated, wear comfortable clothing, and avoid a heavy meal or caffeine shortly before your body wrap.';
  }
  if (serviceName.includes('Massage') || serviceName.includes('Therapy')) {
    return 'Stay hydrated, wear comfortable clothing, and avoid a heavy meal or caffeine shortly before your treatment.';
  }
  if (serviceName.includes('Aromatherapy')) {
    return 'Wear comfortable clothing and let your practitioner know about any fragrance sensitivities before your session.';
  }
  return 'Wear comfortable clothing, stay hydrated, and give yourself a little quiet time before your session.';
}

function createEmailContent(input: BookingEmailInput) {
  const fullName = `${input.firstName} ${input.lastName}`;
  const practitioner =
    input.clinician === 'No preference' ? 'Assigned by our care team' : input.clinician;
  const notes = input.notes.trim();
  const safe = {
    fullName: escapeHtml(fullName),
    serviceName: escapeHtml(input.serviceName),
    duration: String(input.duration),
    price: escapeHtml(input.price),
    practitioner: escapeHtml(practitioner),
    date: escapeHtml(input.date),
    time: escapeHtml(input.time),
    notes: escapeHtml(notes),
    preparation: escapeHtml(preparationTip(input.serviceName)),
  };
  const notesHtml = notes
    ? `<tr><th align="left" style="padding:12px 0;color:#555042;font-weight:600;vertical-align:top;border-top:1px solid #e5dfd3">Guest notes</th><td style="padding:12px 0;color:#202808;border-top:1px solid #e5dfd3">&quot;${safe.notes.replace(/\n/g, '<br>')}&quot;</td></tr>`
    : '';
  const notesText = notes ? `\nGuest notes: ${notes}` : '';

  const html = `
<div style="margin:0;padding:28px 16px;background:#f4f1e8;color:#202808;font-family:'Nunito Sans',Arial,sans-serif;-webkit-font-smoothing:antialiased">
  <div style="max-width:620px;margin:0 auto">
    <div style="overflow:hidden;border:1px solid #cfc7b8;border-radius:24px;background:#faf8f3;box-shadow:0 10px 28px rgba(32,40,8,0.05)">
      <div style="padding:32px 28px;background:#e2e4d7;border-bottom:1px solid #b7bda8;text-align:center">
        <p style="margin:0 0 8px;color:#2e4a34;font-size:11px;font-weight:700;letter-spacing:0.24em;text-transform:uppercase">Serenova Spa · A Forest Sanctuary</p>
        <h1 style="margin:0;color:#202808;font-family:'Lora',Georgia,serif;font-size:30px;font-weight:600;line-height:1.2">Your appointment is confirmed</h1>
      </div>
      <div style="padding:30px 28px">
        <p style="margin:0 0 22px;color:#202808;font-size:15px;line-height:1.7">Dear ${safe.fullName},<br><span style="color:#555042">We’re looking forward to welcoming you for a restorative visit.</span></p>
        <h2 style="margin:0 0 10px;color:#202808;font-family:'Lora',Georgia,serif;font-size:20px;font-weight:600">Appointment summary</h2>
        <table role="presentation" style="width:100%;border-collapse:collapse;border-top:1px solid #cfc7b8;border-bottom:1px solid #cfc7b8;font-size:14px">
          <tr><th align="left" style="padding:12px 0;color:#555042;font-weight:600;width:34%">Treatment</th><td style="padding:12px 0;color:#202808">${safe.serviceName} (${safe.duration} min · ${safe.price})</td></tr>
          <tr><th align="left" style="padding:12px 0;color:#555042;font-weight:600;border-top:1px solid #e5dfd3">Practitioner</th><td style="padding:12px 0;color:#202808;border-top:1px solid #e5dfd3">${safe.practitioner}</td></tr>
          <tr><th align="left" style="padding:12px 0;color:#555042;font-weight:600;border-top:1px solid #e5dfd3">Date &amp; time</th><td style="padding:12px 0;color:#202808;border-top:1px solid #e5dfd3">${safe.date} at ${safe.time}</td></tr>
          ${notesHtml}
        </table>
        <h2 style="margin:24px 0 8px;color:#202808;font-family:'Lora',Georgia,serif;font-size:20px;font-weight:600">A little preparation</h2>
        <p style="margin:0 0 20px;color:#555042;font-size:14px;line-height:1.7">${safe.preparation}</p>
        <div style="margin:0 0 14px;padding:16px 18px;border:1px solid #cfc7b8;border-left:4px solid #6b7f5b;border-radius:16px;background:#f4f1e8">
          <div style="color:#202808;font-size:13px;font-weight:700">Arrive and settle in</div>
          <p style="margin:6px 0 12px;color:#555042;font-size:13px;line-height:1.65">Please arrive 15 minutes early to check in, enjoy herbal tea, and unwind. If you haven’t already, please complete your medical intake form before your visit.</p>
          <a href="https://sarahnessa.github.io/spa-web-app/medical-intake" style="display:inline-block;padding:10px 18px;border-radius:999px;background:#33432b;color:#ffffff;font-size:13px;font-weight:500;text-decoration:none;letter-spacing:1px;">Complete Medical Intake Form</a>
        </div>
        <div style="padding:16px 18px;border:1px solid #cfc7b8;border-radius:16px;background:#f4f1e8">
          <div style="color:#202808;font-size:13px;font-weight:700">Parking and entrance</div>
          <p style="margin:6px 0 0;color:#555042;font-size:13px;line-height:1.65">Complimentary guest parking is available in the spa lot. If it is full, nearby street parking is available; please use the clearly marked main entrance.</p>
        </div>
      </div>
    </div>
    <div style="margin:16px 4px 0;padding:14px 16px;border:1px solid #ded5c0;border-radius:14px;background:#efeadb;color:#555042;font-size:12px;line-height:1.6">
      <strong style="color:#202808"><em>**Serenova Spa is a demo website and this is a simulated demonstration email. No real appointment has been scheduled or charged.**</em></strong>
    </div>
  </div>
</div>`.trim();

  const text = `SERENOVA SPA - YOUR APPOINTMENT IS CONFIRMED\n\nDear ${fullName},\nWe’re looking forward to welcoming you for a restorative visit.\n\nAPPOINTMENT SUMMARY\nTreatment: ${input.serviceName} (${input.duration} min · ${input.price})\nPractitioner: ${practitioner}\nDate & time: ${input.date} at ${input.time}${notesText}\n\nA LITTLE PREPARATION\n${preparationTip(input.serviceName)}\n\nARRIVE AND SETTLE IN\nPlease arrive 15 minutes early to check in, enjoy herbal tea, and unwind. If you haven’t already, complete your medical intake form beforehand: https://sarahnessa.github.io/spa-web-app/medical-intake\n\nPARKING AND ENTRANCE\nComplimentary guest parking is available in the spa lot. If it is full, nearby street parking is available; please use the clearly marked main entrance.\n\nDEMONSTRATION NOTICE\nSerenova Spa is a fictitious/demo website and this is a simulated demonstration email. No real appointment has been scheduled or charged.`;

  return { fullName, html, text };
}

export async function sendBookingConfirmation(input: BookingEmailInput) {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  if (!serviceId || !templateId || !publicKey) {
    if (import.meta.env.DEV) return { mode: 'demo' as const };
    throw new Error('Email confirmation is not configured. Please try again later.');
  }

  const content = createEmailContent(input);
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 15_000);
  let response: Response;
  try {
    response = await fetch(emailJsEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        service_id: serviceId,
        template_id: templateId,
        user_id: publicKey,
        template_params: {
          to_email: input.email,
          email: input.email,
          from_email: input.email,
          to_name: content.fullName,
          name: content.fullName,
          from_name: content.fullName,
          subject: 'SERENOVA SPA - YOUR APPOINTMENT IS CONFIRMED',
          html_body: content.html,
          message: content.text,
        },
      }),
    });
  } catch (error) {
    if (controller.signal.aborted) {
      throw new Error(
        'EmailJS did not respond within 15 seconds. Please check your connection and try again.',
      );
    }
    if (error instanceof TypeError) {
      throw new Error(
        'Could not reach EmailJS. Check that this site origin is allowed in your EmailJS dashboard and try again.',
      );
    }
    throw error;
  } finally {
    window.clearTimeout(timeoutId);
  }

  if (!response.ok) {
    const responseBody = await response.text();
    let providerMessage = responseBody.trim();
    try {
      const details = JSON.parse(responseBody) as EmailJsResponse;
      providerMessage = details.message || providerMessage;
    } catch {
      // EmailJS commonly returns plain-text error messages.
    }
    throw new Error(
      providerMessage || 'We couldn’t send your confirmation email.<br/>Please try again.',
    );
  }

  return { mode: 'sent' as const };
}
