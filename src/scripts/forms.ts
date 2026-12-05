/**
 * Website forms → the restaurant software's public endpoints (same contract as the Pavé Cafe website):
 *   POST {apiBase}/api/public/reservations  and  POST {apiBase}/api/public/members
 * Answers: { status: 'received' } | { status: 'already-registered' } | 400 { status: 'invalid', field } | 429 (too many tries)
 */
import { site } from '../config';

const names: Record<string, string> = { name: 'your name', phone: 'your phone number', date: 'the date', time: 'the time', guests: 'the number of guests', birthday: 'your birthday', note: 'the note', favourite: 'your favourite dish' };

export function wireForm(selector: string, path: string, collect: (d: FormData) => Record<string, unknown>, success: (d: FormData) => string) {
  const form = document.querySelector<HTMLFormElement>(selector);
  if (!form) return;
  const box = form.querySelector<HTMLElement>('.msg')!;
  const button = form.querySelector<HTMLButtonElement>('button')!;
  const say = (kind: 'ok' | 'err', text: string) => {
    box.textContent = text;
    box.className = `msg col-span-2 rounded-xl px-4 py-3 text-sm ${kind === 'ok' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`;
  };

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    // a field only robots fill in: pretend it worked and send nothing
    if (data.get('website')) return say('ok', success(data));
    const label = button.textContent;
    button.disabled = true;
    button.textContent = 'Sending…';
    try {
      const res = await fetch(form.dataset.api!.replace(/\/$/, '') + path, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ branch: form.dataset.branch, ...collect(data) }),
      });
      const answer = await res.json().catch(() => ({}));
      if (res.ok && answer.status === 'received') { say('ok', success(data)); form.reset(); }
      else if (answer.status === 'already-registered') say('ok', 'You are already a member — just give your number at the counter to collect points.');
      else if (res.status === 400 && answer.status === 'invalid') say('err', `Please check ${names[answer.field] ?? 'the form'}.`);
      else if (res.status === 429) say('err', `Too many tries. Please wait a little, or call us on ${site.phone}.`);
      else say('err', `Could not send. Please call us on ${site.phone}.`);
    } catch {
      say('err', `Could not send. Please check your connection, or call us on ${site.phone}.`);
    } finally {
      button.disabled = false;
      button.textContent = label;
    }
  });
}
