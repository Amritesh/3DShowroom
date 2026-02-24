import type { DeliveryEstimate, DeliveryResult } from '../types'

// Simple rule-based delivery estimator (no backend needed)
export function estimateDelivery(params: DeliveryEstimate): DeliveryResult {
  const { pincode, floor, hasLift } = params
  const code = parseInt(pincode.slice(0, 3), 10)

  // Rough metro/tier estimation by pincode prefix
  const isMetro =
    (code >= 110 && code <= 110) || // Delhi
    (code >= 400 && code <= 401) || // Mumbai
    (code >= 560 && code <= 562) || // Bengaluru
    (code >= 600 && code <= 601) || // Chennai
    (code >= 700 && code <= 700) || // Kolkata
    (code >= 500 && code <= 501) // Hyderabad

  const isTier2 =
    (code >= 411 && code <= 413) || // Pune
    (code >= 380 && code <= 382) || // Ahmedabad
    (code >= 302 && code <= 304) || // Jaipur
    (code >= 226 && code <= 228) || // Lucknow
    (code >= 440 && code <= 442) // Nagpur

  const days = isMetro ? '3–5 business days' : isTier2 ? '5–7 business days' : '7–10 business days'

  let floorCharge = 0
  if (floor > 0) {
    const effectiveFloor = hasLift ? Math.max(0, floor - 1) : floor
    floorCharge = effectiveFloor * 200 // ₹200 per floor without lift
  }

  const baseCharge = isMetro ? 499 : isTier2 ? 799 : 1299
  const totalCharge = baseCharge + floorCharge

  const liftNote =
    floor > 0 && !hasLift && floor > 3
      ? ' Note: stairs-only delivery for floors above G+3 may require additional manpower.'
      : ''

  return {
    days,
    charge: `₹${totalCharge.toLocaleString('en-IN')}`,
    note: `Estimated delivery to ${pincode}: ${days}.${liftNote} Delivery fee includes installation.`,
  }
}

export function validatePincode(pincode: string): boolean {
  return /^[1-9][0-9]{5}$/.test(pincode)
}
