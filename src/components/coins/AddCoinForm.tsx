import { useState } from 'react';
import type { CoinGrade, CoinMetal, CoinRecord } from '../../types/coin';
import { todayIso } from '../../lib/utils';

interface AddCoinFormProps {
  onAdd: (coin: CoinRecord) => void;
}

const grades: CoinGrade[] = ['Raw', 'VG', 'F', 'VF', 'XF', 'AU', 'UNC', 'Proof'];
const metals: CoinMetal[] = [
  'Copper',
  'Bronze',
  'Silver',
  'Gold',
  'Nickel',
  'Cupro-Nickel',
  'Brass',
  'Aluminium',
  'Steel',
  'Other',
];

interface FormState {
  title: string;
  country: string;
  denomination: string;
  year: string;
  metal: CoinMetal;
  grade: CoinGrade;
  purchasePrice: string;
  estimatedValue: string;
  notes: string;
}

interface FormErrors {
  title?: string;
  country?: string;
  denomination?: string;
  year?: string;
}

const initialState: FormState = {
  title: '',
  country: '',
  denomination: '',
  year: '',
  metal: 'Silver',
  grade: 'VF',
  purchasePrice: '',
  estimatedValue: '',
  notes: '',
};

export function AddCoinForm({ onAdd }: AddCoinFormProps) {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [successMessage, setSuccessMessage] = useState('');

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));

    setErrors((current) => ({
      ...current,
      [name]: undefined,
    }));

    if (successMessage) {
      setSuccessMessage('');
    }
  }

  function validate(nextForm: FormState) {
    const nextErrors: FormErrors = {};

    if (!nextForm.title.trim()) nextErrors.title = 'Title is required.';
    if (!nextForm.country.trim()) nextErrors.country = 'Country is required.';
    if (!nextForm.denomination.trim()) {
      nextErrors.denomination = 'Denomination is required.';
    }

    if (!nextForm.year.trim()) {
      nextErrors.year = 'Year is required.';
    } else {
      const yearNumber = Number(nextForm.year);
      const currentYear = new Date().getFullYear();

      if (!Number.isInteger(yearNumber) || yearNumber < 1 || yearNumber > currentYear) {
        nextErrors.year = `Enter a valid year between 1 and ${currentYear}.`;
      }
    }

    return nextErrors;
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validate(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSuccessMessage('');
      return;
    }

    const timestamp = todayIso();

    onAdd({
      id: crypto.randomUUID(),
      title: form.title.trim(),
      country: form.country.trim(),
      denomination: form.denomination.trim(),
      year: Number(form.year),
      metal: form.metal,
      grade: form.grade,
      purchasePrice: form.purchasePrice ? Number(form.purchasePrice) : undefined,
      estimatedValue: form.estimatedValue ? Number(form.estimatedValue) : undefined,
      notes: form.notes.trim() || undefined,
      mint: undefined,
      weightGrams: undefined,
      diameterMm: undefined,
      acquiredOn: undefined,
      tags: [],
      images: {},
      createdAt: timestamp,
      updatedAt: timestamp,
    });

    setForm(initialState);
    setErrors({});
    setSuccessMessage('Coin saved successfully.');
  }

  function handleReset() {
    setForm(initialState);
    setErrors({});
    setSuccessMessage('');
  }

  function inputClass(hasError?: string) {
    return `w-full rounded-2xl border bg-stone-50 px-4 py-3 outline-none transition ${
      hasError ? 'border-red-400 focus:border-red-500' : 'border-stone-300 focus:border-amber-500'
    }`;
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[2rem] border border-amber-900/10 bg-white/75 p-6 shadow-sm shadow-stone-200/40"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-amber-800/70">
            Add coin
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-stone-900">
            New collection entry
          </h2>
        </div>
      </div>

      {successMessage ? (
        <p className="mt-4 rounded-2xl bg-green-50 px-4 py-3 text-sm text-green-700">
          {successMessage}
        </p>
      ) : null}

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-stone-700">Title</span>
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            className={inputClass(errors.title)}
            placeholder="Victoria One Rupee"
            aria-invalid={Boolean(errors.title)}
          />
          {errors.title ? <span className="mt-2 block text-sm text-red-600">{errors.title}</span> : null}
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-stone-700">Country</span>
          <input
            name="country"
            value={form.country}
            onChange={handleChange}
            className={inputClass(errors.country)}
            placeholder="India"
            aria-invalid={Boolean(errors.country)}
          />
          {errors.country ? (
            <span className="mt-2 block text-sm text-red-600">{errors.country}</span>
          ) : null}
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-stone-700">Denomination</span>
          <input
            name="denomination"
            value={form.denomination}
            onChange={handleChange}
            className={inputClass(errors.denomination)}
            placeholder="1 Rupee"
            aria-invalid={Boolean(errors.denomination)}
          />
          {errors.denomination ? (
            <span className="mt-2 block text-sm text-red-600">{errors.denomination}</span>
          ) : null}
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-stone-700">Year</span>
          <input
            name="year"
            type="number"
            value={form.year}
            onChange={handleChange}
            className={inputClass(errors.year)}
            placeholder="1862"
            aria-invalid={Boolean(errors.year)}
          />
          {errors.year ? <span className="mt-2 block text-sm text-red-600">{errors.year}</span> : null}
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-stone-700">Metal</span>
          <select
            name="metal"
            value={form.metal}
            onChange={handleChange}
            className={inputClass()}
          >
            {metals.map((metal) => (
              <option key={metal} value={metal}>
                {metal}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-stone-700">Grade</span>
          <select
            name="grade"
            value={form.grade}
            onChange={handleChange}
            className={inputClass()}
          >
            {grades.map((grade) => (
              <option key={grade} value={grade}>
                {grade}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-stone-700">Purchase price</span>
          <input
            name="purchasePrice"
            type="number"
            value={form.purchasePrice}
            onChange={handleChange}
            className={inputClass()}
            placeholder="2800"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-stone-700">Estimated value</span>
          <input
            name="estimatedValue"
            type="number"
            value={form.estimatedValue}
            onChange={handleChange}
            className={inputClass()}
            placeholder="3500"
          />
        </label>

        <label className="block md:col-span-2">
          <span className="mb-2 block text-sm font-medium text-stone-700">Notes</span>
          <textarea
            name="notes"
            value={form.notes}
            onChange={handleChange}
            rows={4}
            className={inputClass()}
            placeholder="Short collector note"
          />
        </label>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="submit"
          className="rounded-full bg-stone-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-stone-700"
        >
          Save coin
        </button>

        <button
          type="button"
          onClick={handleReset}
          className="rounded-full border border-stone-300 px-5 py-3 text-sm font-medium text-stone-700 transition hover:bg-stone-100"
        >
          Reset form
        </button>
      </div>
    </form>
  );
}