import { getStepIndex, RIDE_STEPS } from '../utils/rideFlow.js'
import Icon from './Icon.jsx'

export default function RideProgress({ status }) {
  const currentIndex = getStepIndex(status)

  return (
    <ol className="ride-steps">
      {RIDE_STEPS.map((step, index) => {
        let state = ''
        if (index < currentIndex) {
          state = ' is-done'
        } else if (index === currentIndex) {
          state = ' is-current'
        }

        return (
          <li
            key={step.status}
            className={`ride-step${state}`}
            aria-current={index === currentIndex ? 'step' : undefined}
          >
            <span className="ride-step-marker">
              {index < currentIndex ? <Icon name="check" size={14} strokeWidth={3} /> : index + 1}
            </span>
            <span>{step.label}</span>
          </li>
        )
      })}
    </ol>
  )
}
