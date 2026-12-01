import { useRef, useState, type FormEvent } from 'react'

/*
 * LESSON 4 · Forms: controlled vs uncontrolled
 *
 * CONTROLLED   value={state} + onChange -> React owns the value. Easy to validate, reset,
 *              and derive things from it as the user types. The default choice.
 * UNCONTROLLED defaultValue + a ref (or FormData) -> the DOM owns the value; you read it on
 *              submit. Less code, fine for simple forms.
 */

export function L04Forms() {
  // --- controlled ---
  const [weight, setWeight] = useState('100')
  const kg = Number(weight)
  const isValid = weight !== '' && kg >= 0 && kg <= 500

  // --- uncontrolled ---
  const nameRef = useRef<HTMLInputElement>(null)
  const [submitted, setSubmitted] = useState<string | null>(null)

  function handleUncontrolledSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setSubmitted(`ref says "${nameRef.current?.value}", FormData says "${data.get('exercise')}"`)
  }

  return (
    <>
      <div className="card form">
        <h4>Controlled</h4>
        <label>
          Weight in kg
          <input type="number" value={weight} onChange={(e) => setWeight(e.target.value)} />
        </label>
        {/* Live feedback, because React knows the value on every keystroke */}
        {isValid ? (
          <p>
            That's <strong>{(kg * 2.20462).toFixed(1)} lb</strong> · plates per side:{' '}
            {Math.max(0, (kg - 20) / 2)} kg
          </p>
        ) : (
          <p className="error">Enter 0 – 500 kg</p>
        )}
        <button type="button" onClick={() => setWeight('60')}>
          Reset to 60 (only possible because it's controlled)
        </button>
      </div>

      <form className="card form" onSubmit={handleUncontrolledSubmit}>
        <h4>Uncontrolled</h4>
        <label>
          Exercise
          <input name="exercise" ref={nameRef} defaultValue="Squat" />
        </label>
        <button type="submit">Submit</button>
        {submitted && <p className="muted">{submitted}</p>}
      </form>
    </>
  )
}
