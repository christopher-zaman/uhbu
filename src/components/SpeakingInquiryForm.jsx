import React, { useState } from 'react';
import { trackGA4 } from '../utils/ga4';

export default function SpeakingInquiryForm({
  topics,
  submissionsEnabled = false,
}) {
  const [status, setStatus] = useState('idle');

  async function handleSubmit(event) {
    event.preventDefault();
    if (!submissionsEnabled || status === 'sending') return;

    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form));
    setStatus('sending');

    try {
      const response = await fetch('/api/speaking-inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = await response.json();

      if (!response.ok || result.ok !== true) {
        throw new Error('The inquiry could not be submitted.');
      }
    } catch {
      setStatus('error');
      return;
    }

    form.reset();
    setStatus('sent');
    trackGA4('generate_lead', {
      form_id: 'speaking_inquiry',
      page_path: window.location.pathname,
    });
  }

  return (
    <form onSubmit={handleSubmit} aria-busy={status === 'sending'}>
      <p>Fields marked with an asterisk (*) are required.</p>

      <fieldset disabled={status === 'sending'}>
        <legend className="h5 mb-3">Organizer information</legend>

        <div className="row g-3 mb-4">
          <div className="col-md-6">
            <label className="form-label" htmlFor="speaking-organization">
              Organization *
            </label>
            <input id="speaking-organization" name="organization" className="form-control"
              autoComplete="organization" maxLength={150} required />
          </div>

          <div className="col-md-6">
            <label className="form-label" htmlFor="speaking-name">
              Contact name *
            </label>
            <input id="speaking-name" name="contactName" className="form-control"
              autoComplete="name" maxLength={120} required />
          </div>

          <div className="col-md-6">
            <label className="form-label" htmlFor="speaking-email">
              Email *
            </label>
            <input id="speaking-email" name="email" type="email" className="form-control"
              autoComplete="email" maxLength={254} required />
          </div>

          <div className="col-md-6">
            <label className="form-label" htmlFor="speaking-phone">
              Phone
            </label>
            <input id="speaking-phone" name="phone" type="tel" className="form-control"
              autoComplete="tel" maxLength={40} />
          </div>
        </div>
      </fieldset>

      <fieldset disabled={status === 'sending'}>
        <legend className="h5 mb-3">Event details</legend>

        <div className="row g-3 mb-4">
          <div className="col-md-6">
            <label className="form-label" htmlFor="speaking-event">
              Event name *
            </label>
            <input id="speaking-event" name="eventName" className="form-control"
              maxLength={150} required />
          </div>

          <div className="col-md-6">
            <label className="form-label" htmlFor="speaking-date">
              Proposed date
            </label>
            <input id="speaking-date" name="eventDate" type="date" className="form-control" />
          </div>

          <div className="col-md-6">
            <label className="form-label" htmlFor="speaking-format">
              Event format *
            </label>
            <select id="speaking-format" name="eventFormat" className="form-select"
              defaultValue="" required>
              <option value="" disabled>Select a format</option>
              <option value="In person">In person</option>
              <option value="Virtual">Virtual</option>
              <option value="Hybrid">Hybrid</option>
              <option value="Undecided">Undecided</option>
            </select>
          </div>

          <div className="col-md-6">
            <label className="form-label" htmlFor="speaking-location">
              City, state, or venue
            </label>
            <input id="speaking-location" name="eventLocation" className="form-control"
              maxLength={200} />
          </div>

          <div className="col-md-6">
            <label className="form-label" htmlFor="speaking-audience">
              Estimated audience size
            </label>
            <input id="speaking-audience" name="audienceSize" type="number"
              min="1" step="1" className="form-control" />
          </div>

          <div className="col-md-6">
            <label className="form-label" htmlFor="speaking-duration">
              Requested session length
            </label>
            <input id="speaking-duration" name="sessionLength" className="form-control"
              placeholder="e.g. 45 minutes" maxLength={100} />
          </div>

          <div className="col-md-6">
            <label className="form-label" htmlFor="speaking-topic">
              Requested topic
            </label>
            <select id="speaking-topic" name="topic" className="form-select" defaultValue="">
              <option value="">Select a topic</option>
              {topics.map(({ title }) => (
                <option key={title} value={title}>{title}</option>
              ))}
              <option value="Custom topic">Custom topic</option>
              <option value="Undecided">Undecided</option>
            </select>
          </div>

          <div className="col-md-6">
            <label className="form-label" htmlFor="speaking-budget">
              Estimated speaker budget
            </label>
            <input id="speaking-budget" name="speakerBudget" className="form-control"
              maxLength={100} />
          </div>

          <div className="col-12">
            <label className="form-label" htmlFor="speaking-details">
              Additional details
            </label>
            <textarea id="speaking-details" name="details" className="form-control"
              rows={5} maxLength={2000} />
          </div>
        </div>
      </fieldset>

      <button type="submit" className="btn btn-primary"
        disabled={!submissionsEnabled || status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send Speaking Inquiry'}
      </button>

      {status === 'sent' && (
        <p className="mt-3 mb-0" role="status">
          Thank you. We received your speaking inquiry.
        </p>
      )}

      {status === 'error' && (
        <p className="mt-3 mb-0 text-danger" role="alert">
          We couldn’t send your inquiry. Your details are still here. Please try again.
        </p>
      )}
    </form>
  );
}