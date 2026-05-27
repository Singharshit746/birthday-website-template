import { useState } from 'react'
import { detectDeviceProfile, type DeviceProfile } from '../lib/device'

export type { DeviceProfile }

export function useDeviceProfile(): DeviceProfile {
  return useState(detectDeviceProfile)[0]
}
